#!/usr/bin/env python3
"""
Yarının Mimarları — Yerel Geliştirme ve Doğrudan Kaydetme Sunucusu.

Bu sunucu hem statik web dosyalarını sunar hem de editörden gelen hikaye verilerini
doğrudan projedeki `data/story.json` dosyasına tek tıkla kaydeder.
Böylece dosya indirme, kopyalama veya klasör taşıma işlemlerine gerek kalmaz.
"""

import http.server
import json
import os
import re
import sys
from datetime import datetime
from urllib.parse import urlparse, parse_qs

# Windows konsollarında UTF-8 karakter uyumluluğu
if sys.platform == 'win32':
    try:
        if hasattr(sys.stdout, 'reconfigure'):
            sys.stdout.reconfigure(encoding='utf-8')
        if hasattr(sys.stderr, 'reconfigure'):
            sys.stderr.reconfigure(encoding='utf-8')
    except Exception:
        pass

PORT = 8000
if len(sys.argv) > 1:
    try:
        PORT = int(sys.argv[1])
    except ValueError:
        pass

PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(PROJECT_ROOT, 'data')
STORY_FILE = os.path.join(DATA_DIR, 'story.json')
BACKUP_DIR = os.path.join(DATA_DIR, 'backups')
AUDIO_DIR = os.path.join(PROJECT_ROOT, 'audio')

AUDIO_NAME_RE = re.compile(r'^[a-z0-9][a-z0-9._-]*\.(mp3|ogg|wav|m4a)$')
MAX_AUDIO_BYTES = 50 * 1024 * 1024  # 50 MB


class StoryServerHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=PROJECT_ROOT, **kwargs)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_GET(self):
        if self.path == '/api/status':
            self.send_json_response({
                'ok': True,
                'status': 'running',
                'server': 'yarinin-mimarlari-local-server',
                'activeFile': 'data/story.json',
                'projectRoot': PROJECT_ROOT
            })
            return

        if self.path == '/api/story-list':
            files = []
            if os.path.exists(DATA_DIR):
                for f in os.listdir(DATA_DIR):
                    if f.endswith('.json') and not f.endswith('.backup.json'):
                        files.append(f)
            self.send_json_response({'ok': True, 'files': sorted(files)})
            return

        if self.path == '/api/audio-list':
            files = []
            if os.path.exists(AUDIO_DIR):
                for f in os.listdir(AUDIO_DIR):
                    if AUDIO_NAME_RE.match(f.lower()):
                        files.append(f)
            self.send_json_response({'ok': True, 'files': sorted(files)})
            return

        # Normal statik dosya sunumu
        super().do_GET()

    def do_POST(self):
        if urlparse(self.path).path == '/api/upload-audio':
            self.handle_audio_upload()
            return

        if self.path in ('/api/save-story', '/api/save-active'):
            try:
                content_length = int(self.headers.get('Content-Length', 0))
                body = self.rfile.read(content_length)
                story_data = json.loads(body.decode('utf-8'))

                # Temel doğrulama
                if not isinstance(story_data, dict) or 'nodes' not in story_data:
                    self.send_json_response({'ok': False, 'error': 'Gecersiz hikaye JSON verisi.'}, status=400)
                    return

                # data klasörünü garantiye al
                os.makedirs(DATA_DIR, exist_ok=True)
                os.makedirs(BACKUP_DIR, exist_ok=True)

                # Varsa eski dosyanın yedeğini al
                if os.path.exists(STORY_FILE):
                    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
                    backup_file = os.path.join(BACKUP_DIR, f'story_{timestamp}.json')
                    try:
                        with open(STORY_FILE, 'r', encoding='utf-8') as src, open(backup_file, 'w', encoding='utf-8') as dst:
                            dst.write(src.read())
                    except Exception as e:
                        try:
                            print(f"[Yedekleme Uyarisi] {e}")
                        except Exception:
                            pass

                # data/story.json üzerine kaydet (UTF-8, düzgün girintili)
                with open(STORY_FILE, 'w', encoding='utf-8') as f:
                    json.dump(story_data, f, ensure_ascii=False, indent=2)

                try:
                    print(f"[{datetime.now().strftime('%H:%M:%S')}] [KAYIT TAMAMLANDI] data/story.json basariyla guncellendi!")
                except Exception:
                    pass

                self.send_json_response({
                    'ok': True,
                    'message': 'Hikaye basariyla data/story.json dosyasina kaydedildi!',
                    'file': 'data/story.json',
                    'updatedAt': datetime.now().isoformat()
                })

            except Exception as e:
                try:
                    print(f"[Hata] Kaydetme basarisiz: {e}")
                except Exception:
                    pass
                self.send_json_response({'ok': False, 'error': str(e)}, status=500)
            return

        self.send_response(404)
        self.end_headers()

    def handle_audio_upload(self):
        """Editörde seçilen seslendirme dosyasını projedeki audio/ klasörüne yazar."""
        try:
            query = parse_qs(urlparse(self.path).query)
            name = os.path.basename((query.get('name') or [''])[0]).strip().lower()
            if not AUDIO_NAME_RE.match(name):
                self.send_json_response({'ok': False, 'error': 'Gecersiz ses dosyasi adi: ' + name}, status=400)
                return

            content_length = int(self.headers.get('Content-Length', 0))
            if content_length <= 0:
                self.send_json_response({'ok': False, 'error': 'Bos dosya gonderildi.'}, status=400)
                return
            if content_length > MAX_AUDIO_BYTES:
                self.send_json_response({'ok': False, 'error': 'Dosya cok buyuk (en fazla 50 MB).'}, status=413)
                return

            body = self.rfile.read(content_length)
            os.makedirs(AUDIO_DIR, exist_ok=True)
            with open(os.path.join(AUDIO_DIR, name), 'wb') as f:
                f.write(body)

            try:
                print(f"[{datetime.now().strftime('%H:%M:%S')}] [SES KAYDEDILDI] audio/{name}")
            except Exception:
                pass

            self.send_json_response({'ok': True, 'file': name})
        except Exception as e:
            try:
                print(f"[Hata] Ses dosyasi kaydedilemedi: {e}")
            except Exception:
                pass
            self.send_json_response({'ok': False, 'error': str(e)}, status=500)

    def send_json_response(self, data, status=200):
        body = json.dumps(data, ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        # Konsol kirliliğini azaltmak için sadece API isteklerini yazdır
        try:
            if '/api/' in (args[0] if args else ''):
                sys.stderr.write(f"[{datetime.now().strftime('%H:%M:%S')}] API Istek: {args[0]}\n")
        except Exception:
            pass


def run():
    server_address = ('', PORT)
    httpd = http.server.HTTPServer(server_address, StoryServerHandler)
    print("=" * 60)
    print("  YARININ MIMARLARI - YEREL DUZENLEME VE KAYDETME SUNUCUSU")
    print("=" * 60)
    print(f" Sunucu adresi : http://localhost:{PORT}/editor/")
    print(f" Kayit hedefi  : {STORY_FILE}")
    print(" Editorden 'Projeye Kaydet' dendiginde dogrudan bu dosya guncellenir.")
    print(" Sunucuyu kapatmak icin pencereyi kapatabilir veya Ctrl+C yapabilirsiniz.")
    print("=" * 60)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nSunucu durduruldu.")
        sys.exit(0)


if __name__ == '__main__':
    run()
