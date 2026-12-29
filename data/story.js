window.STORY_DATA = {
  "schemaVersion": 1,
  "id": "yarinin-mimarlari",
  "title": "Yarının Mimarları",
  "startNode": "tanitim",
  "audioBasePath": "audio/",
  "nodes": {
    "tanitim": {
      "text": "Tanıtım",
      "audio": "tanitim-sesi.mp3",
      "scene": "kapak",
      "choices": [
        {
          "text": "devam et",
          "audio": "giris-sol.mp3",
          "next": "birinci-bolum"
        },
        {
          "text": "devam et",
          "audio": "giris-sag.mp3",
          "next": "birinci-bolum"
        }
      ]
    },
    "birinci-bolum": {
      "text": "Birinci Bölüm",
      "audio": "birinci-bolum-ses.mp3",
      "scene": "ev",
      "chapter": 1,
      "choices": [
        {
          "text": "Devam et",
          "audio": "yeni-sahne-sol.mp3",
          "next": "uyandiginda-ses"
        },
        {
          "text": "Devam et",
          "audio": "yeni-sahne-sag.mp3",
          "next": "uyandiginda-ses"
        }
      ]
    },
    "yine-o-ruya-mi": {
      "text": "Yine o rüya mı?",
      "audio": "1-annes1-2-1.mp3",
      "scene": "ev",
      "chapter": 1,
      "speaker": "anne",
      "choices": [
        {
          "text": "Devam et",
          "audio": "yine-o-ruya-mi-sol.mp3",
          "next": "gibi-gibi-benzer-bir-sey"
        },
        {
          "text": "Devam et",
          "audio": "yine-o-ruya-mi-sag.mp3",
          "next": "gibi-gibi-benzer-bir-sey"
        }
      ]
    },
    "gibi-gibi-benzer-bir-sey": {
      "text": "Gibi gibi. Benzer bir şey.",
      "audio": "1-miras1-1.mp3",
      "scene": "ev",
      "chapter": 1,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "gibi-gibi-benzer-bir-sey-sol.mp3",
          "next": "bir-sure-ikisi-de-ses"
        },
        {
          "text": "Devam et",
          "audio": "gibi-gibi-benzer-bir-sey-sag.mp3",
          "next": "bir-sure-ikisi-de-ses"
        }
      ]
    },
    "1-miras2-1": {
      "text": "Evet yine aynısı oldu. Artık sıradan bir rüya olduğunu düşünmüyorum. Belki bir rüya değil. Belki hatırlamam gereken bir şey.",
      "audio": "1-miras2-1.mp3",
      "scene": "ev",
      "chapter": 1,
      "speaker": "mira",
      "choices": [
        {
          "text": "devam et",
          "audio": "1-miras2-1-sol.mp3",
          "next": "bir-sure-ikisi-de-ses"
        },
        {
          "text": "devam et",
          "audio": "1-miras2-1-sag.mp3",
          "next": "bir-sure-ikisi-de-ses"
        }
      ]
    },
    "bir-sure-ikisi-de-ses": {
      "text": "Bir süre ikisi de konuşmadı. Annesi onun için endişeleniyordu; bir süredir her gece birbirine benzer kabuslar görüyordu ve sanki o anları gerçekten yaşamışçasına kabusun etkisinden bir türlü çıkamıyordu. Ve bu konuda üstüne gitmeye çalıştığı her an  kendinden daha da fazla uzaklaştırıyor gibi hissediyordu.\n \n \n— Pazar Yeri —\n \nPazar yeri her hafta olduğu gibi oldukça kalabalıktı. Mira çevresine bakmadan annesinin arkasından yürüyordu, çamur her adımda ayak tabanına yapışıp çıkıyordu. Balık ve peynir kokusu, baharatlar, kızaran yağ kokusu ve daha birçok ürünün hepsi bir arada havaya karışmış bir haldeydi. Her tezgahın önünden bir bir geçtikçe burnunu daha da sıkı kapatıyordu.\n \nYolda ilerlerken bir kadın ve kocasının konuşmasına kulak misafiri oldu.\n ",
      "audio": "bir-sure-ikisi-de-ses.mp3",
      "scene": "pazar",
      "chapter": 1,
      "choices": [
        {
          "text": "devam et",
          "audio": "bir-sure-ikisi-de-ses-sol.mp3",
          "next": "1-pazardakikadin-1"
        },
        {
          "text": "devam et",
          "audio": "bir-sure-ikisi-de-ses-sag.mp3",
          "next": "1-pazardakikadin-1"
        }
      ]
    },
    "1-annes1-2-1-yine-o-ruya-mi": {
      "text": "\nYine o rüya mı?",
      "audio": "1-annes1-2-1.mp3",
      "scene": "ev",
      "chapter": 1,
      "speaker": "anne",
      "choices": [
        {
          "text": "devam et",
          "audio": "1-annes1-2-1-yine-o-ruya-mi-sol.mp3",
          "next": "1-miras2-1"
        },
        {
          "text": "devam et",
          "audio": "1-annes1-2-1-yine-o-ruya-mi-sag.mp3",
          "next": "1-miras2-1"
        }
      ]
    },
    "uyandiginda-ses": {
      "text": "Uyandığında güneş çoktan pencereden girmiş, yüzünün sol tarafını ısıtıyordu. Yüzünün sağ tarafı ise hâlâ soğuktu, bu yüzden kendini biraz daha battaniyeye gömdü. Dışarıda usulca esen rüzgar ağaç dallarının arasından geçerken sanki fısıltılarla bir şeyler anlatmaya çalışıyor gibi yaprakları hışırdatıyordu. Biraz daha, diye düşündü. Biraz daha burada sakince uzanıp yeterince ısındığında aşağıya inecekti.\n \nMutfak sıcaktı. Ocağın üstündeki tencere fokur fokur kaynıyor, buharı tavana kadar çıkıyordu. Annesi sırtı dönük, bir şekilde doğrama tahtasında sebzeleri doğramakla meşguldü. Ağır adımlarla masaya oturdu. Hiç ses etmedi. Annesinin bir şeylerle uğraşırken hep mırıldandığı ezgileri dinledi. Bu ortam her ne kadar onun için oldukça huzur verici olsa da içindeki kasvetli ruh hali hiçbir şekilde tam anlamıyla geçmiyordu. Bir süredir içinde tanımlayamadığı, onu yiyip bitiren rahatsız edici bir his vardı.\n \nAnnesi daha dönmeden bile her şeyin farkındaydı. O yüzden Mira daha bir şey demeden onu sorulara boğmak istemedi. Masaya tek tek kahvaltılıkları koydu ardından ocaktan yemeğini de alıp masaya oturdu. Çok geçmeden sessizliği bozmaya karar verdi.",
      "audio": "uyandiginda-ses.mp3",
      "scene": "ev",
      "chapter": 1,
      "choices": [
        {
          "text": "'Bu sessizlik bazen taşıdığım en ağır yük oluyor. Onu söze dökmeden de taşımak mümkün mü?'",
          "audio": "1-mira-ica1.mp3",
          "next": "yine-o-ruya-mi",
          "introAudio": "secim1-ses.mp3"
        },
        {
          "text": "Belki de her sabah yeniden doğmak bu... Ağırlığı taşımak için güne yeniden razı olmak",
          "audio": "uyandiginda-ses-sag.mp3",
          "next": "1-annes1-2-1-yine-o-ruya-mi",
          "introAudio": "secim-7-secim-b-ses.mp3"
        }
      ]
    },
    "1-pazardakikadin-1": {
      "text": "Doğuda yine biri alınmış. Değirmencinin oğluymuş. Daha on altı yaşındaymış.",
      "audio": "1-pazardakikadin-1.mp3",
      "scene": "pazar",
      "chapter": 1,
      "speaker": "kadin",
      "choices": [
        {
          "text": "Devam et",
          "audio": "1-pazardakikadin-1-sol.mp3",
          "next": "1-pazardakiadam-1"
        },
        {
          "text": "Devam et",
          "audio": "1-pazardakikadin-1-sag.mp3",
          "next": "1-pazardakiadam-1"
        }
      ]
    },
    "1-pazardakiadam-1": {
      "text": "Büyücü mü?",
      "audio": "1-pazardakiadam-1.mp3",
      "scene": "pazar",
      "chapter": 1,
      "speaker": "adam",
      "choices": [
        {
          "text": "Devam et",
          "audio": "1-pazardakiadam-1-sol.mp3",
          "next": "2-pazardakikadin-2"
        },
        {
          "text": "Devam et",
          "audio": "1-pazardakiadam-1-sag.mp3",
          "next": "2-pazardakikadin-2"
        }
      ]
    },
    "2-pazardakikadin-2": {
      "text": "Ne olacak, büyücü tabii.",
      "audio": "2-pazardakikadin-2.mp3",
      "scene": "pazar",
      "chapter": 1,
      "speaker": "kadin",
      "choices": [
        {
          "text": "Devam et",
          "audio": "2-pazardakikadin-2-sol.mp3",
          "next": "2-pazardakiadam-2"
        },
        {
          "text": "Devam et",
          "audio": "2-pazardakikadin-2-sag.mp3",
          "next": "2-pazardakiadam-2"
        }
      ]
    },
    "2-pazardakiadam-2": {
      "text": "Çok yazık, çok.",
      "audio": "2-pazardakiadam-2.mp3",
      "scene": "pazar",
      "chapter": 1,
      "speaker": "adam",
      "choices": [
        {
          "text": "Devam et",
          "audio": "2-pazardakiadam-2-sol.mp3",
          "next": "saray-muhafizlari-son-zamanlarda-ses"
        },
        {
          "text": "Devam et",
          "audio": "2-pazardakiadam-2-sag.mp3",
          "next": "saray-muhafizlari-son-zamanlarda-ses"
        }
      ]
    },
    "saray-muhafizlari-son-zamanlarda-ses": {
      "text": "Saray muhafızları son zamanlarda denetimleri arttırmışlardı. Gece ansızın evlere baskın yapıyor ve büyücü olduğundan şüphelendikleri kişileri mahzenlere götürüyorlardı. Her ne kadar tüm bu baskınları gizli ve sessiz halletmeye çalışsalar da sabah olduğunda hiçbir haber vermeden ansızın yok olan insanların akıbetini kasaba halkı içten içe biliyordu. Kimsenin hesap soracak ya da gerçeği ortaya çıkarmaya çalışacak cesareti yoktu. Sanki hiçbir şey olmamış gibi gündelik rutinlerine devam etmeleri gerekiyordu.",
      "audio": "saray-muhafizlari-son-zamanlarda-ses.mp3",
      "scene": "koy",
      "chapter": 1,
      "choices": [
        {
          "text": "Devam et",
          "audio": "saray-muhafizlari-son-zamanlarda-ses-sol.mp3",
          "next": "bolum-2-ses"
        },
        {
          "text": "Devam et",
          "audio": "saray-muhafizlari-son-zamanlarda-ses-sag.mp3",
          "next": "bolum-2-ses"
        }
      ]
    },
    "bolum-2-ses": {
      "text": "Bölüm 2",
      "audio": "bolum-2-ses.mp3",
      "scene": "ahir",
      "chapter": 2,
      "choices": [
        {
          "text": "Devam et",
          "audio": "bolum-2-ses-sol.mp3",
          "next": "pazardan-dondukten-sonra-ses"
        },
        {
          "text": "Devam et",
          "audio": "bolum-2-ses-sag.mp3",
          "next": "pazardan-dondukten-sonra-ses"
        }
      ]
    },
    "pazardan-dondukten-sonra-ses": {
      "text": "Pazardan döndükten sonra Mira ineği sağmak için ahıra gitmişti. İşini bitirdikten sonra acele etmedi. Ahırda samanların yoğunlukta olduğu bir köşeye oturdu. Çok rahat olduğu söylenemez de ama burada herkesten kendine daha izole hissediyor, düşünceleri ile baş başa kalıyordu. Kafasını toparlamaya çalışırken acele etmedi; biraz ahırı seyretti. İnekler bir köşede durmuş yemeğini yiyordu, dünya başka türlü dönse de ineğin haberi olmazdı. Onun için her gün sadece yemek ve dinlenme derdi ile geçiyordu. Belki de bir inek olmalıydı — kendini tüm dünyevi dertlerden soyutlayıp sadece yemeğini ve uykusunu dert etmeliydi.",
      "audio": "pazardan-dondukten-sonra-ses.mp3",
      "scene": "ahir",
      "chapter": 2,
      "choices": [
        {
          "text": "'Belki bu çağrı bir tehdit değil. Belki kaçmak, kaybolmaktan daha tehlikeli.'",
          "audio": "2-mira-ica1.mp3",
          "next": "2-miras1-1",
          "introAudio": "secim2-secim-a-ses.mp3"
        },
        {
          "text": "Bu rüyalar beni tüketiyor. Ama belki tükenmek, dönüşümün başlangıcıdır",
          "audio": "2-mira-icb1.mp3",
          "next": "2-miras2-1",
          "introAudio": "secim2-secim-b-ses.mp3"
        }
      ]
    },
    "2-miras1-1": {
      "text": "Bir inek olmak isterdim. Tüm bu dertlerden arınmak isterdim. Hala dertsiz olabilirim. Kaçabilirim, çok uzaklara giderim. Ama nereye, kime...",
      "audio": "2-miras1-1.mp3",
      "scene": "ahir",
      "chapter": 2,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "2-miras1-1-sol.mp3",
          "next": "o-sirada-surekli-geceleri-ses"
        },
        {
          "text": "Devam et",
          "audio": "2-miras1-1-sag.mp3",
          "next": "o-sirada-surekli-geceleri-ses"
        }
      ]
    },
    "2-miras2-1": {
      "text": "Ya sonsuza kadar bu rüyayı taşırım, ya da anlamını ararım.",
      "audio": "2-miras2-1.mp3",
      "scene": "ahir",
      "chapter": 2,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "2-miras2-1-sol.mp3",
          "next": "o-sirada-surekli-geceleri-ses"
        },
        {
          "text": "Devam et",
          "audio": "2-miras2-1-sag.mp3",
          "next": "o-sirada-surekli-geceleri-ses"
        }
      ]
    },
    "o-sirada-surekli-geceleri-ses": {
      "text": "O sırada sürekli geceleri gördüğü kabusu düşündü. Köyün dışında kalmış orman yolunun girişindeki taş kemerin oradaydı. Sisli bir gece olduğu için etrafını göremiyordu. Derken duyduğu karga sesiyle irkildi. Hemen ardından bir karga gelip taş kemerin üstüne kondu. Daha sonrasında ormanın derinliklerinden kalın ve boğuk bir sesin onun ismini söylediğini duydu. Bunun üzerine karga ormanın derinliklerine kadar uçtu. Her ne kadar şu an tüyleri ürpermekten diken diken olmuş olsa da derinliklerden gelen bu çağrıya kayıtsız kalamıyordu. Temkinli ve yavaş adımlarla ormanın derinliklerine doğru ilerledi.\n\nOrmanda ilerlediği her adımda ağaçlar daha da sıkılaşıyor ve yollar daha da daralıyordu. Bir süre sonra önüne çıkan kalın duvarla aniden durdu. Burasının yolun sonu olduğunu düşünüyordu ama geri çekilip biraz uzaktan bakınca aslında bunun devasa bir gövdeye sahip bir ağaç olduğunu gördü. Elini ağacın gövdesine koyup etrafında bir tur atmaya başladı. Ağacın arka tarafına geldiğinde ise boydan boya gövdeyi kaplamış kocaman ve nemli yosunlar gördü. Kendine engel olamayıp yosunlara yavaşça dokundu. Daha sonrasında elini çekmeye çalıştığında yosunlar sanki bir bataklıkmış gibi elini ağacın içine doğru çekmeye başladı; panikle daha çok çırpındı ama çırpındıkça daha da içeriye batıyordu. Bir anda ormanın sessizliğini bir karga sürüsünün çığlıkları bozdu. Kendini kurtarmaya çalıştıkça daha batıyor ve kargaların çığlıkları artıyordu. Artık nefes nefese kalmıştı ve mücadele edecek gücü yoktu; bu yüzden kendini tamamen ağacın gövdesine bıraktı. Daha sonrası ise tamamen karanlık.\n\nGözlerini açtığında kendini soğuk bir zeminde yatarken bulmuştu. Ellerinden yardım alarak hafifçe kendini doğrultmaya çalıştı ama ilk denemesinde başaramadı. Başı dönüyordu, ortamda çok yoğun bir koku vardı. Kan kokuyordu, ölüm kokuyordu...\n\nBurada daha fazla böyle çaresizce yatamazdı; o yüzden bir çırpıda gücünü toplayarak ayağa kalktı. Etrafına baktığında az ilerisinde anlamlandıramadığı metalden olan bir obje gördü. Etrafını dumanlar sarmıştı ve tuhaf sesler çıkarıyordu. Yavaş adımlarla objeye doğru yaklaştı. Daha sonrasında bunun çok büyük metal bir küre olduğunu gördü. Şuraya dokunmasıyla beraber kürenin bir kısmının yukarıya doğru açılmasıyla irkildi. İçeriye baktığında yaralı genç bir adam gördü. Acaba durumu iyi mi diye onu kontrol etmek adına eğildi. İki elini adamın başının yanlarına koydu. O sırada adam bir anda gözünü açtı ve...",
      "audio": "o-sirada-surekli-geceleri-ses.mp3",
      "scene": "ruya",
      "chapter": 2,
      "choices": [
        {
          "text": "Devam et",
          "audio": "o-sirada-surekli-geceleri-ses-sol.mp3",
          "next": "4-yabanci-zep2"
        },
        {
          "text": "Devam et",
          "audio": "o-sirada-surekli-geceleri-ses-sag.mp3",
          "next": "4-yabanci-zep2"
        }
      ]
    },
    "4-yabanci-zep2": {
      "text": "Artık çok geç.",
      "audio": "4-yabanci-zep2.mp3",
      "scene": "ruya",
      "chapter": 2,
      "speaker": "yabanci",
      "choices": [
        {
          "text": "Devam et",
          "audio": "4-yabanci-zep2-sol.mp3",
          "next": "ne-gecmisti-ne-olmustu-ses"
        },
        {
          "text": "Devam et",
          "audio": "4-yabanci-zep2-sag.mp3",
          "next": "ne-gecmisti-ne-olmustu-ses"
        }
      ]
    },
    "ne-gecmisti-ne-olmustu-ses": {
      "text": "Ne geçmişti, ne olmuştu — tam bunları sorgulayacağı sırada bir anda adamın kafası bir kuru kafatasına dönüştü. O ürperti ile ellerini geri çekti ve çığlık attı. Böylelikle rüyasından uyanmış oldu.\n\nGece bir türlü uyku tutmamıştı. İçindeki huzursuzluk bastırmaya çalıştıkça daha da ortaya çıkıyordu. Aklı sürekli gördüğü rüyadaki adama gidiyordu. Yatağından doğruldu ve düşünmeye başladı. Ya sonsuza kadar bu laneti her gece yaşayacaktı ya da artık ona gösterilen bu rüyaların anlamını aramanın peşine düşecekti. Cevap basitti; o yüzden hiç oyalanmadan ayağa kalkıp hazırlanmaya başladı. Daha sonrasında annesine fark ettirmeden sessiz adımlarla ilerleyerek dışarıya çıktı.\n\nDışarısı soğuktu ama hareketsiz değildi. Rüzgar dalları birbirine sürtüyordu, yapraklar arasında geçerken tuhaf, kesik kesik sesler çıkarıyordu — bazen bir fısıltı gibi, bazense bir hışırtı. Kimseye fark ettirmeden ormanın yolunu tuttu.",
      "audio": "ne-gecmisti-ne-olmustu-ses.mp3",
      "scene": "koy",
      "chapter": 2,
      "choices": [
        {
          "text": "Devam et",
          "audio": "ne-gecmisti-ne-olmustu-ses-sol.mp3",
          "next": "bolum-3-ses"
        },
        {
          "text": "Devam et",
          "audio": "ne-gecmisti-ne-olmustu-ses-sag.mp3",
          "next": "bolum-3-ses"
        }
      ]
    },
    "bolum-3-ses": {
      "text": "Bölüm 3",
      "audio": "bolum-3-ses.mp3",
      "scene": "agac",
      "chapter": 3,
      "choices": [
        {
          "text": "Devam et",
          "audio": "bolum-3-ses-sol.mp3",
          "next": "tas-kemerin-dogrudan-ses"
        },
        {
          "text": "Devam et",
          "audio": "bolum-3-ses-sag.mp3",
          "next": "tas-kemerin-dogrudan-ses"
        }
      ]
    },
    "tas-kemerin-dogrudan-ses": {
      "text": "Taş kemerin doğrudan yanından geçip ormana ilerledi. Ağaçlar sıklaştı, resmen rüyasındaki gibi gökyüzünü üstten kapattı, ay ışığı parça parça gelir oldu. Yerde düşen yaprakların çürümesinin o ekşimsi ama biraz da tatlı kokusunu ve köklerin neminden gelen bir soğukluğu her adımında daha yoğun hissediyordu.\n\nMira rüyasında gördüğü ağacın yanına gelince elini bir ağaç kabuğuna bastı. Sert, kuru — daha sonrasında sanki ağaçtan ona bir titreşim geliyormuş gibi hissetti; hep kulağını ağaca dayadı. Ağacın içinden sanki bir nabız atıyor gibiydi.",
      "audio": "tas-kemerin-dogrudan-ses.mp3",
      "scene": "agac",
      "chapter": 3,
      "choices": [
        {
          "text": "Bir şeyin nabzını hissetmek, onun canlı olduğunu kabul etmek demek. Onunla iletişim kurabilirim.",
          "audio": "3-mira-ica1.mp3",
          "next": "3-miras1-1",
          "introAudio": "secim-4-secim-a-ses.mp3"
        },
        {
          "text": "Korkuyu hissetmek cesaretsizlik değildir. Korkularına rağmen yürümek, işte asıl cesaret budur. En cesurlar en büyük korkanlardır",
          "audio": "3-mira-icb1.mp3",
          "next": "3-miras2-1",
          "introAudio": "secim-4-secim-b-ses.mp3"
        }
      ]
    },
    "3-miras1-1": {
      "text": "Duyuyorum seni. Ne söylemek istiyorsun?",
      "audio": "3-miras1-1.mp3",
      "scene": "agac",
      "chapter": 3,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "3-miras1-1-sol.mp3",
          "next": "bir-anda-yere-savruldu-ses"
        },
        {
          "text": "Devam et",
          "audio": "3-miras1-1-sag.mp3",
          "next": "bir-anda-yere-savruldu-ses"
        }
      ]
    },
    "3-miras2-1": {
      "text": "Bunun sonu ne olursa olsun, bilmek kaçmaktan iyidir.",
      "audio": "3-miras2-1.mp3",
      "scene": "agac",
      "chapter": 3,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "3-miras2-1-sol.mp3",
          "next": "bir-anda-yere-savruldu-ses"
        },
        {
          "text": "Devam et",
          "audio": "3-miras2-1-sag.mp3",
          "next": "bir-anda-yere-savruldu-ses"
        }
      ]
    },
    "bir-anda-yere-savruldu-ses": {
      "text": "Bir anda yere savruldu. Kulakları öyle tiz çınladı ki kafası patlayacakmış gibi hissetti. Daha sonra aniden bir sessizlik oldu — sanki dünya nefesini tutmuştu.\n\nAğacın öbür tarafından bir ses geldi. Yorgun, biraz şaşkın:",
      "audio": "bir-anda-yere-savruldu-ses.mp3",
      "scene": "orman",
      "chapter": 3,
      "choices": [
        {
          "text": "Devam et",
          "audio": "bir-anda-yere-savruldu-ses-sol.mp3",
          "next": "1-yabanci-zep1"
        },
        {
          "text": "Devam et",
          "audio": "bir-anda-yere-savruldu-ses-sag.mp3",
          "next": "1-yabanci-zep1"
        }
      ]
    },
    "1-yabanci-zep1": {
      "text": "— Ne… ne oldu?",
      "audio": "1-yabanci-zep1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "yabanci",
      "choices": [
        {
          "text": "Devam et",
          "audio": "1-yabanci-zep1-sol.mp3",
          "next": "mira-dogruldu-ses"
        },
        {
          "text": "Devam et",
          "audio": "1-yabanci-zep1-sag.mp3",
          "next": "mira-dogruldu-ses"
        }
      ]
    },
    "mira-dogruldu-ses": {
      "text": "Mira doğruldu, elleri titriyordu. Karşısında yaralar içinde bir adam vardı. Giyinişinden hal ve tavırlarından buraya ait olmadığı belliydi. Adam Mira'nın sorusunu cevapsız bıraktı. Bir süre etrafa bakındı. Mira onu bir tehdit gibi algıladığı için bu sefer daha şiddetli bir şekilde aynı soruyu tekrar etti.",
      "audio": "mira-dogruldu-ses.mp3",
      "scene": "orman",
      "chapter": 3,
      "choices": [
        {
          "text": "Kim olduğu değil, burada ne aradığı önemli.",
          "audio": "4-mira-ica1-retake.mp3",
          "next": "4-mira-s1-1",
          "introAudio": "secim-5-secim-a-ses.mp3"
        },
        {
          "text": "Seçim B",
          "audio": "mira-dogruldu-ses-sag.mp3",
          "next": "4-mira-s2-1"
        }
      ]
    },
    "4-mira-s1-1": {
      "text": "— Burada ne yapıyorsun?\nHey sana diyorum!",
      "audio": "4-mira-s1-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "4-mira-s1-1-sol.mp3",
          "next": "2-yabanci-zeps1-1"
        },
        {
          "text": "Devam et",
          "audio": "4-mira-s1-1-sag.mp3",
          "next": "2-yabanci-zeps1-1"
        }
      ]
    },
    "2-yabanci-zeps1-1": {
      "text": "Çok çok uzaklardan gelmiş ve kaybolmuş bir yabancı sadece.",
      "audio": "2-yabanci-zeps1-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "yabanci",
      "choices": [
        {
          "text": "Devam et",
          "audio": "2-yabanci-zeps1-1-sol.mp3",
          "next": "hemen-ardindan-atli-ses"
        },
        {
          "text": "Devam et",
          "audio": "2-yabanci-zeps1-1-sag.mp3",
          "next": "hemen-ardindan-atli-ses"
        }
      ]
    },
    "4-mira-s2-1": {
      "text": "Seni buraya kim gönderdi, Kimsin sen?",
      "audio": "4-mira-s2-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "4-mira-s2-1-sol.mp3",
          "next": "2-yabanci-zeps2-1"
        },
        {
          "text": "Devam et",
          "audio": "4-mira-s2-1-sag.mp3",
          "next": "2-yabanci-zeps2-1"
        }
      ]
    },
    "2-yabanci-zeps2-1": {
      "text": "Kimse...",
      "audio": "2-yabanci-zeps2-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "yabanci",
      "choices": [
        {
          "text": "Devam et",
          "audio": "2-yabanci-zeps2-1-sol.mp3",
          "next": "4-mira-s2-2"
        },
        {
          "text": "Devam et",
          "audio": "2-yabanci-zeps2-1-sag.mp3",
          "next": "4-mira-s2-2"
        }
      ]
    },
    "4-mira-s2-2": {
      "text": "Böyle kolayca geçiştiremezsin beni, hemen kim olduğunu anlat.",
      "audio": "4-mira-s2-2.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "4-mira-s2-2-sol.mp3",
          "next": "2-yabanci-zeps2-2"
        },
        {
          "text": "Devam et",
          "audio": "4-mira-s2-2-sag.mp3",
          "next": "2-yabanci-zeps2-2"
        }
      ]
    },
    "2-yabanci-zeps2-2": {
      "text": "Haklısın. Ama şu an gerçeği anlatmak için vaktimiz yok.",
      "audio": "2-yabanci-zeps2-2.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "yabanci",
      "choices": [
        {
          "text": "Devam et",
          "audio": "2-yabanci-zeps2-2-sol.mp3",
          "next": "hemen-ardindan-atli-ses"
        },
        {
          "text": "Devam et",
          "audio": "2-yabanci-zeps2-2-sag.mp3",
          "next": "hemen-ardindan-atli-ses"
        }
      ]
    },
    "hemen-ardindan-atli-ses": {
      "text": "Hemen ardından uzaktan gelen atlı sesleri duyulmaya başladı. Mira bunun ne anlama geldiğini biliyordu; yüreğini korku kapladı.",
      "audio": "hemen-ardindan-atli-ses.mp3",
      "scene": "orman",
      "chapter": 3,
      "choices": [
        {
          "text": "Kim doğru, kim yanlış — bilmiyorum. Ama şu an hareket etmek, düşünmekten daha önemli.",
          "audio": "5-mira-ica1-retake.mp3",
          "next": "5-mira-s1-1",
          "introAudio": "secim-6-secim-a-ses.mp3"
        },
        {
          "text": "Kaçmak suçlu görünmemizi sağlar. Ama bu yabancı kılık kıyafeti yüzünden her şekilde bizi şüpheli gösterecektir.",
          "audio": "hemen-ardindan-atli-ses-sag.mp3",
          "next": "5-mira-s2-1",
          "introAudio": "secim-6-secim-b-ses.mp3"
        }
      ]
    },
    "5-mira-s1-1": {
      "text": "Buradan bir an önce kaçmalıyız.",
      "audio": "5-mira-s1-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "5-mira-s1-1-sol.mp3",
          "next": "3-yabanci-zeps3-1"
        },
        {
          "text": "Devam et",
          "audio": "5-mira-s1-1-sag.mp3",
          "next": "3-yabanci-zeps3-1"
        }
      ]
    },
    "3-yabanci-zeps3-1": {
      "text": "Nereye?",
      "audio": "3-yabanci-zeps3-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "yabanci",
      "choices": [
        {
          "text": "Devam et",
          "audio": "3-yabanci-zeps3-1-sol.mp3",
          "next": "5-mira-s1-2"
        },
        {
          "text": "Devam et",
          "audio": "3-yabanci-zeps3-1-sag.mp3",
          "next": "5-mira-s1-2"
        }
      ]
    },
    "5-mira-s1-2": {
      "text": "— Bilmiyorum. Ama burada kalmak bir seçenek değil.",
      "audio": "5-mira-s1-2.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "5-mira-s1-2-sol.mp3",
          "next": "sesle-irkildi-ses"
        },
        {
          "text": "Devam et",
          "audio": "5-mira-s1-2-sag.mp3",
          "next": "sesle-irkildi-ses"
        }
      ]
    },
    "5-mira-s2-1": {
      "text": "Git. Ben kalıp durumu açıklarım.",
      "audio": "5-mira-s2-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "5-mira-s2-1-sol.mp3",
          "next": "3-yabanci-zeps4-1"
        },
        {
          "text": "Devam et",
          "audio": "5-mira-s2-1-sag.mp3",
          "next": "3-yabanci-zeps4-1"
        }
      ]
    },
    "3-yabanci-zeps4-1": {
      "text": "Neyi kime?",
      "audio": "3-yabanci-zeps4-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "yabanci",
      "choices": [
        {
          "text": "Devam et",
          "audio": "3-yabanci-zeps4-1-sol.mp3",
          "next": "5-mira-s2-2-retake"
        },
        {
          "text": "Devam et",
          "audio": "3-yabanci-zeps4-1-sag.mp3",
          "next": "5-mira-s2-2-retake"
        }
      ]
    },
    "5-mira-s2-2-retake": {
      "text": "Git diyorum. Çabuk!",
      "audio": "5-mira-s2-2-retake.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "5-mira-s2-2-retake-sol.mp3",
          "next": "sesle-irkildi-ses"
        },
        {
          "text": "Devam et",
          "audio": "5-mira-s2-2-retake-sag.mp3",
          "next": "sesle-irkildi-ses"
        }
      ]
    },
    "sesle-irkildi-ses": {
      "text": "Ama Adam daha olanları idrak edememişken bir anda arkasında duyduğu sesle irkildi.",
      "audio": "sesle-irkildi-ses.mp3",
      "scene": "orman",
      "chapter": 3,
      "choices": [
        {
          "text": "Devam et",
          "audio": "sesle-irkildi-ses-sol.mp3",
          "next": "ona-seslenen-ses"
        },
        {
          "text": "Devam et",
          "audio": "sesle-irkildi-ses-sag.mp3",
          "next": "ona-seslenen-ses"
        }
      ]
    },
    "ona-seslenen-ses": {
      "text": "Ona seslenen kişi baş muhafız Lyra'nın kendisiydi. Aynı otoriter ve baskın tonla bu sefer onlara emretti:",
      "audio": "ona-seslenen-ses.mp3",
      "scene": "orman",
      "chapter": 3,
      "choices": [
        {
          "text": "Devam et",
          "audio": "ona-seslenen-ses-sol.mp3",
          "next": "1-lyra-1"
        },
        {
          "text": "Devam et",
          "audio": "ona-seslenen-ses-sag.mp3",
          "next": "1-lyra-1"
        }
      ]
    },
    "1-lyra-1": {
      "text": "— Ellerinizi kaldırın. Yavaşça buraya gelin.",
      "audio": "1-lyra-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "lyra",
      "choices": [
        {
          "text": "Devam et",
          "audio": "1-lyra-1-sol.mp3",
          "next": "mira-donup-ses"
        },
        {
          "text": "Devam et",
          "audio": "1-lyra-1-sag.mp3",
          "next": "mira-donup-ses"
        }
      ]
    },
    "mira-donup-ses": {
      "text": "Mira donup kalmıştı ama karşılaştığı yabancı ellerini kaldırıp Lyra'ya doğru yaklaştı. Lyra onu sorgular şekilde konuştu:",
      "audio": "mira-donup-ses.mp3",
      "scene": "orman",
      "chapter": 3,
      "choices": [
        {
          "text": "Devam et",
          "audio": "mira-donup-ses-sol.mp3",
          "next": "2-lyra-2"
        },
        {
          "text": "Devam et",
          "audio": "mira-donup-ses-sag.mp3",
          "next": "2-lyra-2"
        }
      ]
    },
    "2-lyra-2": {
      "text": "Bu büyüyü sen mi yarattın?",
      "audio": "2-lyra-2.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "lyra",
      "choices": [
        {
          "text": "Neden bahsediyor? İnkar etmem lazım.",
          "audio": "6-mira-ica1.mp3",
          "next": "6-mira-s1-1",
          "introAudio": "secim-7-secim-a-ses.mp3"
        },
        {
          "text": "Belki susmalıyım. En mantıklısı bu olur.",
          "audio": "2-lyra-2-sag.mp3",
          "next": "3-lyras2-1",
          "introAudio": "secim-7-secim-b-ses.mp3"
        }
      ]
    },
    "6-mira-s1-1": {
      "text": "Ben kimseye zarar vermedim. Ne olduğunu bilmiyorum.",
      "audio": "6-mira-s1-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "6-mira-s1-1-sol.mp3",
          "next": "3-lyras1-1"
        },
        {
          "text": "Devam et",
          "audio": "6-mira-s1-1-sag.mp3",
          "next": "3-lyras1-1"
        }
      ]
    },
    "3-lyras1-1": {
      "text": "Suçluların hepsi böyle inkar eder. Alın bunları.",
      "audio": "3-lyras1-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "lyra",
      "choices": [
        {
          "text": "Devam et",
          "audio": "3-lyras1-1-sol.mp3",
          "next": "lyranin-sozleriyle-ses"
        },
        {
          "text": "Devam et",
          "audio": "3-lyras1-1-sag.mp3",
          "next": "lyranin-sozleriyle-ses"
        }
      ]
    },
    "3-lyras2-1": {
      "text": "Neden konuşmuyorsunuz? Hemen kendinizi açıklayın! Sizinle uğraşamayacağım her şekilde sizi konuşturmanın yolunu bulurum. Muhafızlar, alın bunları saraya götürün.",
      "audio": "3-lyras2-1.mp3",
      "scene": "orman",
      "chapter": 3,
      "speaker": "lyra",
      "choices": [
        {
          "text": "Devam et",
          "audio": "3-lyras2-1-sol.mp3",
          "next": "lyranin-sozleriyle-ses"
        },
        {
          "text": "Devam et",
          "audio": "3-lyras2-1-sag.mp3",
          "next": "lyranin-sozleriyle-ses"
        }
      ]
    },
    "lyranin-sozleriyle-ses": {
      "text": "Lyra'nın sözleri ile etraflarını muhafızlar sarmıştı. Mira daha kendini açıklayamadan kafasına indirilen bir sopa darbesiyle bir anda bayıldı.",
      "audio": "lyranin-sozleriyle-ses.mp3",
      "scene": "orman",
      "chapter": 3,
      "choices": [
        {
          "text": "Devam et",
          "audio": "lyranin-sozleriyle-ses-sol.mp3",
          "next": "bolum-4"
        },
        {
          "text": "Devam et",
          "audio": "lyranin-sozleriyle-ses-sag.mp3",
          "next": "bolum-4"
        }
      ]
    },
    "bolum-4": {
      "text": "Bölüm 4\n\nMira kendine geldiği zaman ilk önce bileklerini ve boynunu saran soğuk metali hissetti. Başı vurmanın etkisiyle çok ağrıyordu. Aynı şekilde bulunduğu havasız ortamı saran mayhoş koku ağrısını daha da kötüleştiriyordu.\n\nDerken birinin ona seslendiğini duydu:",
      "audio": "bolum-4.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "choices": [
        {
          "text": "Devam et",
          "audio": "bolum-4-sol.mp3",
          "next": "1-zep1"
        },
        {
          "text": "Devam et",
          "audio": "bolum-4-sag.mp3",
          "next": "1-zep1"
        }
      ]
    },
    "1-zep1": {
      "text": "Sonunda uyandın demek ha, böyle tanışmak istemezdim doğrusu ama yapacak pek bir şey yok. Ben Zep.",
      "audio": "1-zep1.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "1-zep1-sol.mp3",
          "next": "mira-yavasca-kafasini-ses"
        },
        {
          "text": "Devam et",
          "audio": "1-zep1-sag.mp3",
          "next": "mira-yavasca-kafasini-ses"
        }
      ]
    },
    "mira-yavasca-kafasini-ses": {
      "text": "Mira yavaşça kafasını kaldırıp sağındaki adama baktığında onun ormanda gördüğü adam olduğunu fark etti. Her yeri yara bere içindeydi; üzerinden gelen kan ve ter kokusunun yoğunluğu yüzünden Mira yüzünü buruşturdu.",
      "audio": "mira-yavasca-kafasini-ses.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "choices": [
        {
          "text": "Devam et",
          "audio": "mira-yavasca-kafasini-ses-sol.mp3",
          "next": "2-zep2"
        },
        {
          "text": "Devam et",
          "audio": "mira-yavasca-kafasini-ses-sag.mp3",
          "next": "2-zep2"
        }
      ]
    },
    "2-zep2": {
      "text": "Çok konuşkan bir tip değilsin ha?",
      "audio": "2-zep2.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "2-zep2-sol.mp3",
          "next": "zep-tekrardan-onunla-ses"
        },
        {
          "text": "Devam et",
          "audio": "2-zep2-sag.mp3",
          "next": "zep-tekrardan-onunla-ses"
        }
      ]
    },
    "zep-tekrardan-onunla-ses": {
      "text": "Zep tekrardan onunla konuşmaya çalışmıştı ama çabası nafileydi; Mira'nın ağzını açacak ne bir gücü kalmıştı ne de cesareti.",
      "audio": "zep-tekrardan-onunla-ses.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "choices": [
        {
          "text": "Devam et",
          "audio": "zep-tekrardan-onunla-ses-sol.mp3",
          "next": "3-zep3"
        },
        {
          "text": "Devam et",
          "audio": "zep-tekrardan-onunla-ses-sag.mp3",
          "next": "3-zep3"
        }
      ]
    },
    "3-zep3": {
      "text": "Bak şu an bunu tartışmanın çok iyi bir vakti olmayabilir ama bana bu yerde neler döndüğünü anlatman gerekiyor.",
      "audio": "3-zep3.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "3-zep3-sol.mp3",
          "next": "zep-in-sozleri-ile-ses"
        },
        {
          "text": "Devam et",
          "audio": "3-zep3-sag.mp3",
          "next": "zep-in-sozleri-ile-ses"
        }
      ]
    },
    "zep-in-sozleri-ile-ses": {
      "text": "Zep'in sözleri ile Mira durdu, düşündü. Sahiden ne olmuştu — çevresini ve olanları idrak edemiyordu. Çok geçmeden hatırladıkları ile dehşete düştü.",
      "audio": "zep-in-sozleri-ile-ses.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "choices": [
        {
          "text": "Bir de kendini tanıtmaya, muhabbet açmaya çalışıyor, bu konuşmalar için çok geç kaldık? Sanki her şey normalmiş gibi.",
          "audio": "7-mira-ica1.mp3",
          "next": "7-mira-s1-1",
          "introAudio": "secim-8-secim-a-ses.mp3"
        },
        {
          "text": "Bu adam kim? Ve ona güvenmeli miyim? Daha iyi bir seçeneği yok gibi?",
          "audio": "7-mira-icb1.mp3",
          "next": "7-mira-s2-1",
          "introAudio": "secim-8-secim-b-ses.mp3"
        }
      ]
    },
    "7-mira-s1-1": {
      "text": "Nerede olduğumuzu biliyor musun?",
      "audio": "7-mira-s1-1.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "7-mira-s1-1-sol.mp3",
          "next": "4-zeps1-1"
        },
        {
          "text": "Devam et",
          "audio": "7-mira-s1-1-sag.mp3",
          "next": "4-zeps1-1"
        }
      ]
    },
    "4-zeps1-1": {
      "text": "Sarayın mahzenlerinden biri. Ve birazdan sorgulamaya gelecekler.",
      "audio": "4-zeps1-1.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "4-zeps1-1-sol.mp3",
          "next": "7-mira-s1-2"
        },
        {
          "text": "Devam et",
          "audio": "4-zeps1-1-sag.mp3",
          "next": "7-mira-s1-2"
        }
      ]
    },
    "7-mira-s1-2": {
      "text": "Evet çok zekisin. Sonra ne olacak peki onu da akıl edebilir misin? Sonra... infaz edecekler bizi.",
      "audio": "7-mira-s1-2.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "7-mira-s1-2-sol.mp3",
          "next": "8-mira1"
        },
        {
          "text": "Devam et",
          "audio": "7-mira-s1-2-sag.mp3",
          "next": "8-mira1"
        }
      ]
    },
    "7-mira-s2-1": {
      "text": "Neden bana yardım etmek isteyesin ki?",
      "audio": "7-mira-s2-1.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "7-mira-s2-1-sol.mp3",
          "next": "4-zeps1-2"
        },
        {
          "text": "Devam et",
          "audio": "7-mira-s2-1-sag.mp3",
          "next": "4-zeps1-2"
        }
      ]
    },
    "4-zeps1-2": {
      "text": "Dürüst cevap vereceğim? Sana ihtiyacım var. Burada neler oluyor bitiyor hiçbir şey bilmiyorum",
      "audio": "4-zeps1-2.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "4-zeps1-2-sol.mp3",
          "next": "7-mira-s2-2"
        },
        {
          "text": "Devam et",
          "audio": "4-zeps1-2-sag.mp3",
          "next": "7-mira-s2-2"
        }
      ]
    },
    "7-mira-s2-2": {
      "text": "En azından dürüstsün.",
      "audio": "7-mira-s2-2.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "7-mira-s2-2-sol.mp3",
          "next": "8-mira1"
        },
        {
          "text": "Devam et",
          "audio": "7-mira-s2-2-sag.mp3",
          "next": "8-mira1"
        }
      ]
    },
    "8-mira1": {
      "text": "Bizi büyücü zannettiler. Sarayın uçsuz bucaksız mahzenlerinden birinde olmamız lazım. Birazdan bizi sorgulamaya geldikten sonra...",
      "audio": "8-mira1.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "8-mira1-sol.mp3",
          "next": "5-zep4"
        },
        {
          "text": "Devam et",
          "audio": "8-mira1-sag.mp3",
          "next": "5-zep4"
        }
      ]
    },
    "5-zep4": {
      "text": "Şanslısın küçük kız. Seni ve beni buradan çıkarıyorum. Sadece ayağınla olabildiğince sert bir şekilde bileğime vurman lazım.",
      "audio": "5-zep4.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "5-zep4-sol.mp3",
          "next": "mira-bu-yeni-ses"
        },
        {
          "text": "Devam et",
          "audio": "5-zep4-sag.mp3",
          "next": "mira-bu-yeni-ses"
        }
      ]
    },
    "mira-bu-yeni-ses": {
      "text": "Mira bu yeni tanıştığı yabancının onunla dalga geçip geçmediğini anlayamıyordu; ayrıca ona güvenip güvenmemesi gerektiğinden emin değildi.",
      "audio": "mira-bu-yeni-ses.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "choices": [
        {
          "text": "Devam et",
          "audio": "mira-bu-yeni-ses-sol.mp3",
          "next": "6-zep5"
        },
        {
          "text": "Devam et",
          "audio": "mira-bu-yeni-ses-sag.mp3",
          "next": "6-zep5"
        }
      ]
    },
    "6-zep5": {
      "text": "Hadi oyalanma, çok vaktimiz yok.",
      "audio": "6-zep5.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "'Bazen en mantıklı hareket, risk almaktır.'",
          "audio": "9-mira-ica1.mp3",
          "next": "9-mira-s1-1",
          "introAudio": "secim-9-secim-a-ses.mp3"
        },
        {
          "text": "Ona güvenmiyorum ama başka çarem yok",
          "audio": "9-mira-icb1.mp3",
          "next": "9-mira-s2-1",
          "introAudio": "secim-9-secim-b-ses.mp3"
        }
      ]
    },
    "9-mira-s1-1": {
      "text": "Peki. Güveniyorum sana.",
      "audio": "9-mira-s1-1.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "9-mira-s1-1-sol.mp3",
          "next": "7-zeps2-1"
        },
        {
          "text": "Devam et",
          "audio": "9-mira-s1-1-sag.mp3",
          "next": "7-zeps2-1"
        }
      ]
    },
    "9-mira-s2-1": {
      "text": "Başka çaremiz olmadığı için yapıyorum bunu. Bunu unutma. Sana güvenmiyorum",
      "audio": "9-mira-s2-1.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "9-mira-s2-1-sol.mp3",
          "next": "7-zeps2-1"
        },
        {
          "text": "Devam et",
          "audio": "9-mira-s2-1-sag.mp3",
          "next": "7-zeps2-1"
        }
      ]
    },
    "7-zeps2-1": {
      "text": "Tamam, hadi çabuk.",
      "audio": "7-zeps2-1.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "7-zeps2-1-sol.mp3",
          "next": "mira-baska-caresi-ses"
        },
        {
          "text": "Devam et",
          "audio": "7-zeps2-1-sag.mp3",
          "next": "mira-baska-caresi-ses"
        }
      ]
    },
    "mira-baska-caresi-ses": {
      "text": "Mira başka çaresi olmadığını biliyordu; o yüzden dediğini yaptı, var gücüyle ayağını kaldırdı ve sağ tarafında zincirlenmiş olan Zep'in bileğine bastırdı.\n\nBunu yapmasıyla beraber bir anda kırmızı bir ince ışık bileğinden yukarıya doğru çıktı ve onu tutan kelepçeyi ortadan ikiye böldü.\n\nMira'nın şaşkınlıktan ağzı açık kalmıştı. Bu yabancı gerçekten de bir büyücüydü. Anlık içine korku kapladı — bir büyücüye yardım etmişti; bunun anlamı artık bir daha evine dönemeyeceğiydi.\n\nO bunları düşünürken Zep bileğindeki kırmızı ışınla diğer kelepçeleri de ortadan ikiye ayırdı, daha sonra Mira'nınkileri çıkardı. Kelepçelerin çıkmasıyla Mira bileğinin ne kadar sıkı bağlandığını fark etti.",
      "audio": "mira-baska-caresi-ses.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "choices": [
        {
          "text": "Devam et",
          "audio": "mira-baska-caresi-ses-sol.mp3",
          "next": "8-zep6"
        },
        {
          "text": "Devam et",
          "audio": "mira-baska-caresi-ses-sag.mp3",
          "next": "8-zep6"
        }
      ]
    },
    "8-zep6": {
      "text": "Süper, şimdi buradan çıkıyoruz. Sadece bana tutun.",
      "audio": "8-zep6.mp3",
      "scene": "mahzen",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "8-zep6-sol.mp3",
          "next": "mira-ilk-basta-ses"
        },
        {
          "text": "Devam et",
          "audio": "8-zep6-sag.mp3",
          "next": "mira-ilk-basta-ses"
        }
      ]
    },
    "mira-ilk-basta-ses": {
      "text": "Mira ilk başta şüphe duysa da başka çaresi yoktu. O yüzden elini tuttu ve bir anda ortadan kayboldular. Hemen ardından kendini ormanlık açık bir arazide buldu. Ortamın aydınlığı ve ferahlığı bu ani geçişle beraber onda bir şok etkisi yarattı.\n\nKendini geri attı ve titreyen sesiyle:",
      "audio": "mira-ilk-basta-ses.mp3",
      "scene": "arazi",
      "chapter": 4,
      "choices": [
        {
          "text": "Devam et",
          "audio": "mira-ilk-basta-ses-sol.mp3",
          "next": "10-mira2"
        },
        {
          "text": "Devam et",
          "audio": "mira-ilk-basta-ses-sag.mp3",
          "next": "10-mira2"
        }
      ]
    },
    "10-mira2": {
      "text": "Sen bir büyücüsün.",
      "audio": "10-mira2.mp3",
      "scene": "arazi",
      "chapter": 4,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "10-mira2-sol.mp3",
          "next": "9-zep7"
        },
        {
          "text": "Devam et",
          "audio": "10-mira2-sag.mp3",
          "next": "9-zep7"
        }
      ]
    },
    "9-zep7": {
      "text": "Evet evet, o tarz bir şey; herkes sürprizlerle dolu olduğumu söyler.",
      "audio": "9-zep7.mp3",
      "scene": "arazi",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "9-zep7-sol.mp3",
          "next": "mira-ona-tekrar-ses"
        },
        {
          "text": "Devam et",
          "audio": "9-zep7-sag.mp3",
          "next": "mira-ona-tekrar-ses"
        }
      ]
    },
    "mira-ona-tekrar-ses": {
      "text": "Mira ona tekrar baktığında gördüğü metal objenin içine girip oradaki başka düğmeler veya kollarla oynadığını gördü. Her düğmeye basışında makineden tuhaf sesler çıkıyordu.\n\nMeraklısına yenik düşüp birçok soru sormaya başladı:",
      "audio": "mira-ona-tekrar-ses.mp3",
      "scene": "arazi",
      "chapter": 4,
      "choices": [
        {
          "text": "Devam et",
          "audio": "mira-ona-tekrar-ses-sol.mp3",
          "next": "11-mira3"
        },
        {
          "text": "Devam et",
          "audio": "mira-ona-tekrar-ses-sag.mp3",
          "next": "11-mira3"
        }
      ]
    },
    "11-mira3": {
      "text": "Yani sen gerçekten bir büyücü müsün? Orada uğraştığın şey ne öyle? Hayatımda daha önce hiç böyle bir şey görmemiştim. Sen nasıl bir büyücüsün?",
      "audio": "11-mira3.mp3",
      "scene": "arazi",
      "chapter": 4,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "11-mira3-sol.mp3",
          "next": "10-zep8"
        },
        {
          "text": "Devam et",
          "audio": "11-mira3-sag.mp3",
          "next": "10-zep8"
        }
      ]
    },
    "10-zep8": {
      "text": "Bak şu konuda bir anlaşalım. Ben büyücü değilim, ben buraya ait bile değilim. Bunu sana nasıl anlatırım bilmiyorum ama... ben gelecekten geliyorum.",
      "audio": "10-zep8.mp3",
      "scene": "arazi",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "10-zep8-sol.mp3",
          "next": "mira-bunu-duymasiyla-ses"
        },
        {
          "text": "Devam et",
          "audio": "10-zep8-sag.mp3",
          "next": "mira-bunu-duymasiyla-ses"
        }
      ]
    },
    "mira-bunu-duymasiyla-ses": {
      "text": "Mira bunu duymasıyla beraber şok olmuştu. Böyle bir şeyin mümkün olabileceğini bile daha önce hiç düşünmemişti. Ama bir bakıma başka açıklaması olamaz diye de düşünüyordu.\n\nZep'e sorduğu soruların rahatsız edici olduğunun farkındaydı; ayrıca üzerinde çalıştığı obje ile uğraşırken homurdanmasından ötürü onu rahatsız etmemesi gerektiğini biliyordu. Ama sorması gereken çok soru vardı ve ne yapması gerektiğini bilmiyordu.\n\nArtık evine dönemezdi. Eğer dönerse kendisinin ve annesinin başına büyük bir bela gelecekti. Şimdilik bu garip yabancıya güvenmekten başka çaresi yoktu.\n\nPeki neden geldin, neden buradasın — diye sormaktan kendini alıkoyamadı. Zep bu sefer alaycı tavrının aksine ciddi bir şekilde:",
      "audio": "mira-bunu-duymasiyla-ses.mp3",
      "scene": "arazi",
      "chapter": 4,
      "choices": [
        {
          "text": "Devam et",
          "audio": "mira-bunu-duymasiyla-ses-sol.mp3",
          "next": "11-zep9"
        },
        {
          "text": "Devam et",
          "audio": "mira-bunu-duymasiyla-ses-sag.mp3",
          "next": "11-zep9"
        }
      ]
    },
    "11-zep9": {
      "text": "dünyanın sonu geliyor.",
      "audio": "11-zep9.mp3",
      "scene": "arazi",
      "chapter": 4,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "11-zep9-sol.mp3",
          "next": "5-bolum-ses"
        },
        {
          "text": "Devam et",
          "audio": "11-zep9-sag.mp3",
          "next": "5-bolum-ses"
        }
      ]
    },
    "5-bolum-ses": {
      "text": "5. Bölüm\nMira duyduklarına inanamamıştı; bu yüzden daha fazla açıklaması için ısrarcı olmuştu. Zep ise:",
      "audio": "5-bolum-ses.mp3",
      "scene": "arazi",
      "chapter": 5,
      "choices": [
        {
          "text": "Devam et",
          "audio": "5-bolum-ses-sol.mp3",
          "next": "12-zep10"
        },
        {
          "text": "Devam et",
          "audio": "5-bolum-ses-sag.mp3",
          "next": "12-zep10"
        }
      ]
    },
    "12-zep10": {
      "text": "BAK BU ACİL BİR DURUM, SANA HER ŞEYİ HEMEN AÇIKLAYAMAM.",
      "audio": "12-zep10.mp3",
      "scene": "arazi",
      "chapter": 5,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "12-zep10-sol.mp3",
          "next": "13-zep11"
        },
        {
          "text": "Devam et",
          "audio": "12-zep10-sag.mp3",
          "next": "13-zep11"
        }
      ]
    },
    "13-zep11": {
      "text": "Ama bana buraları birileri gerekiyor, o yüzden benimle gelmeyi ne dersin? Yolda her şeyi öğrenirsin.",
      "audio": "13-zep11.mp3",
      "scene": "arazi",
      "chapter": 5,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "13-zep11-sol.mp3",
          "next": "bunu-dedi-ses"
        },
        {
          "text": "Devam et",
          "audio": "13-zep11-sag.mp3",
          "next": "bunu-dedi-ses"
        }
      ]
    },
    "bunu-dedi-ses": {
      "text": "Bunu dedi ve ona elini uzattı. Mira artık geri dönüşün olmadığının iyice farkına varmıştı; bu yüzden Zep'in elini tuttu ve Zep onu elinden tutup makineye bindirdi.\n\nDüğmelerle uğraşıp bazı ayarlamalar yaparken bir yandan da meraklı gözlerle etrafı inceleyen Mira'yı rahatlatmak için konuşmaya başladı:",
      "audio": "bunu-dedi-ses.mp3",
      "scene": "makine",
      "chapter": 5,
      "choices": [
        {
          "text": "Devam et",
          "audio": "bunu-dedi-ses-sol.mp3",
          "next": "14-zep12"
        },
        {
          "text": "Devam et",
          "audio": "bunu-dedi-ses-sag.mp3",
          "next": "14-zep12"
        }
      ]
    },
    "14-zep12": {
      "text": "Bu içinde bulunduğumuz metal küreyi bir çeşit taşıt gibi düşünebilirsin; bizim uzayda ve zamanda seyahat etmemizi sağlıyor.",
      "audio": "14-zep12.mp3",
      "scene": "makine",
      "chapter": 5,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "14-zep12-sol.mp3",
          "next": "mira-anlik-duraksadi-ses"
        },
        {
          "text": "Devam et",
          "audio": "14-zep12-sag.mp3",
          "next": "mira-anlik-duraksadi-ses"
        }
      ]
    },
    "mira-anlik-duraksadi-ses": {
      "text": "Mira anlık duraksadı — uzay mı? Uzaya çıkılabileceğini bile bilmiyordu. Bugünlük kafası çok fazla yeni bilgi ile dolmuştu ve hâlâ her defasında şaşırıyordu.\n\nDaha sonra bir anda uzay gemisinin kapısı kapandı; artık tamamen bu metal küre içindeydiler. Zep ona heyecanla döndü:",
      "audio": "mira-anlik-duraksadi-ses.mp3",
      "scene": "makine",
      "chapter": 5,
      "choices": [
        {
          "text": "Devam et",
          "audio": "mira-anlik-duraksadi-ses-sol.mp3",
          "next": "15-zep13"
        },
        {
          "text": "Devam et",
          "audio": "mira-anlik-duraksadi-ses-sag.mp3",
          "next": "15-zep13"
        }
      ]
    },
    "15-zep13": {
      "text": "Hazır mısın? Sıkı tutun, şimdi atlayışı gerçekleştireceğiz.",
      "audio": "15-zep13.mp3",
      "scene": "makine",
      "chapter": 5,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "15-zep13-sol.mp3",
          "next": "mira-sadece-ses"
        },
        {
          "text": "Devam et",
          "audio": "15-zep13-sag.mp3",
          "next": "mira-sadece-ses"
        }
      ]
    },
    "mira-sadece-ses": {
      "text": "Mira sadece onu başıyla onaylamakla yetindi. Daha sonra bir anda makinedeki sesler artmaya başladı. Ve bir sarsıntı oldu sanki yerden yükselmiş gibiydiler daha sonra sarsıntılar iyice arttı; adeta çılgın dalgaların olduğu bir gemideymiş gibi hissediyordu. Daha sonra bir anda sarsıntılar durdu.\n\nMira bu duruma çok şaşırmıştı; adeta göz açıp kapayıncaya kadar olmuştu her şey.",
      "audio": "mira-sadece-ses.mp3",
      "scene": "makine",
      "chapter": 5,
      "choices": [
        {
          "text": "Devam et",
          "audio": "mira-sadece-ses-sol.mp3",
          "next": "16-zep14-retake"
        },
        {
          "text": "Devam et",
          "audio": "mira-sadece-ses-sag.mp3",
          "next": "16-zep14-retake"
        }
      ]
    },
    "16-zep14-retake": {
      "text": "Evet, artık geleceğe geldik.",
      "audio": "16-zep14-retake.mp3",
      "scene": "makine",
      "chapter": 5,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "16-zep14-retake-sol.mp3",
          "next": "17-zep15"
        },
        {
          "text": "Devam et",
          "audio": "16-zep14-retake-sag.mp3",
          "next": "17-zep15"
        }
      ]
    },
    "17-zep15": {
      "text": "Bu işin tüm eğlencesini bir yana bırakırsak, mekiğin kapısını açmadan önce seni uyarmam gereken bir durum var. Birazdan göreceğin manzara seni şaşırtabilir. Doğrusu bu yolculuğa çıktığımda ben de böyle bir şey görmeyi hiç beklemiyordum. Şu an dışarısı nasıl desem... olması gereken gelecek değil. Bunu açıklaması biraz zor, o yüzden kendi gözlerinle görmeni isterim.",
      "audio": "17-zep15.mp3",
      "scene": "makine",
      "chapter": 5,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "17-zep15-sol.mp3",
          "next": "mira-bu-sozlerden-ses"
        },
        {
          "text": "Devam et",
          "audio": "17-zep15-sag.mp3",
          "next": "mira-bu-sozlerden-ses"
        }
      ]
    },
    "mira-bu-sozlerden-ses": {
      "text": "Mira bu sözlerden hiçbir anlam çıkaramamıştı; merakla onun ne yapacağını bekliyordu.\n\nDaha sonrasında Zep kapıyı açtı ve dışarı çıktı; hemen ardından kolundan tutarak Mira'yı çıkardı. Dışarıya çıkması ile beraber Mira'nın gözleri anlamlandıramadığı bir şekilde yanıyordu, burnuna çok ağır ve tanımlayamadığı bir koku geliyordu — adeta nefesi daralmıştı. Bu nasıl bir gelecekti böyle.\n\nDaha sonrasında elleriyle gözyaşlarını silip gözünü açtığında karşısında bomboş ve karanlık içinde bir dünya gördü.\n\nZep'ten ayrılıp hemen birkaç adım geminin çevresinde dolandı — her yer karanlığa bürünmüştü, gökyüzü bile kara bulutlarla kaplıydı. Hiçbir şekilde bir gün ışığı gelemiyordu; etraf bu sebepten ötürü çok soğuktu.",
      "audio": "mira-bu-sozlerden-ses.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "choices": [
        {
          "text": "Gelecek aslında kıyamet mi, yoksa yanlış zamanı mı bulduk?",
          "audio": "12-mira-ica1.mp3",
          "next": "12-mira-s1-1",
          "introAudio": "secim-12-secim-a-ses.mp3"
        },
        {
          "text": "Artık evime dönemem. Peki ya bu gelecek benim evim olacak mı? Yoksa bu başka bir zaman mı?",
          "audio": "12-mira-icb1.mp3",
          "next": "12-mira-s2-1-retake",
          "introAudio": "secim-12-secim-b-ses.mp3"
        }
      ]
    },
    "12-mira-s1-1": {
      "text": "Bu nasıl bir gelecek böyle — adeta bir kıyamet sahnesini andırıyor. İnsanlar nerede, medeniyet nerede?",
      "audio": "12-mira-s1-1.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "12-mira-s1-1-sol.mp3",
          "next": "18-zeps2-1"
        },
        {
          "text": "Devam et",
          "audio": "12-mira-s1-1-sag.mp3",
          "next": "18-zeps2-1"
        }
      ]
    },
    "12-mira-s2-1-retake": {
      "text": "Annem... Köyüm... Hepsi bu mu oluyor? Burası geleceğimiz mi?",
      "audio": "12-mira-s2-1-retake.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "12-mira-s2-1-retake-sol.mp3",
          "next": "18-zeps2-1"
        },
        {
          "text": "Devam et",
          "audio": "12-mira-s2-1-retake-sag.mp3",
          "next": "18-zeps2-1"
        }
      ]
    },
    "18-zeps2-1": {
      "text": "Bilmiyorum. Belki. Bu hangi alternatif zaman böyle? Elara'yı acilen bulmalıyız.",
      "audio": "18-zeps2-1.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "18-zeps2-1-sol.mp3",
          "next": "19-zep16"
        },
        {
          "text": "Devam et",
          "audio": "18-zeps2-1-sag.mp3",
          "next": "19-zep16"
        }
      ]
    },
    "19-zep16": {
      "text": "Biliyor musun, aslında benim geldiğim gelecekle bunun hiçbir alakası yok. Sık sık zaman yolculuğu yaparım; mal alıp satarım, bir bakıma ticaretle uğraşıyorum diyebilirim. Kısaca bu benim boyumu aşan bir problem. Ne kadar zamanımız var bilmiyorum, bunu düzeltmek için ne yapmalıyız bilmiyorum; hatta buna neyin sebep olduğunu bile bilmiyorum. Ama şimdilik yapılabilecek en iyi şey Elara'yı bulmak.",
      "audio": "19-zep16.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "19-zep16-sol.mp3",
          "next": "13-mira4"
        },
        {
          "text": "Devam et",
          "audio": "19-zep16-sag.mp3",
          "next": "13-mira4"
        }
      ]
    },
    "13-mira4": {
      "text": "O da kim? Elara kim?",
      "audio": "13-mira4.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "13-mira4-sol.mp3",
          "next": "12-mira-s1-2"
        },
        {
          "text": "Devam et",
          "audio": "13-mira4-sag.mp3",
          "next": "12-mira-s1-2"
        }
      ]
    },
    "12-mira-s1-2": {
      "text": "Bu mu onun işi?",
      "audio": "12-mira-s1-2.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "12-mira-s1-2-sol.mp3",
          "next": "20-zep17"
        },
        {
          "text": "Devam et",
          "audio": "12-mira-s1-2-sag.mp3",
          "next": "20-zep17"
        }
      ]
    },
    "20-zep17": {
      "text": "Benim için eski bir dost. Ama diğerleri için bu zaman yolculuğu olayının asıl mucidi. Maalesef yaptığı bir deneyden ötürü kendisinin bu zaman boyutları arasında bir yerde sıkıştığı düşünülüyor; uzun zamandır herkes ona ulaşmaya çalışıyor.",
      "audio": "20-zep17.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "20-zep17-sol.mp3",
          "next": "14-mira5"
        },
        {
          "text": "Devam et",
          "audio": "20-zep17-sag.mp3",
          "next": "14-mira5"
        }
      ]
    },
    "14-mira5": {
      "text": "Peki biz ulaşabilecek miyiz?",
      "audio": "14-mira5.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "speaker": "mira",
      "choices": [
        {
          "text": "Devam et",
          "audio": "14-mira5-sol.mp3",
          "next": "21-zep18"
        },
        {
          "text": "Devam et",
          "audio": "14-mira5-sag.mp3",
          "next": "21-zep18"
        }
      ]
    },
    "21-zep18": {
      "text": "Hiçbir fikrim yok. Ama denemekten başka çaremiz yok; o yüzden zaman kaybetmeden gel, araca geri dönelim.",
      "audio": "21-zep18.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "speaker": "zep",
      "choices": [
        {
          "text": "Devam et",
          "audio": "21-zep18-sol.mp3",
          "next": "mira-kafasini-salladi-ses"
        },
        {
          "text": "Devam et",
          "audio": "21-zep18-sag.mp3",
          "next": "mira-kafasini-salladi-ses"
        }
      ]
    },
    "mira-kafasini-salladi-ses": {
      "text": "Mira kafasını salladı ve bir an önce aracın içine girdi — bu zehirli havayı daha fazla tutarsa bayılacağını hissediyordu. Hatta elini burnuna götürdüğünde biraz kan aktığını fark etti. Ama şimdi bunun için hiç endişelenecek bir ruh halinde değildi; bir anda hayatında çok büyük değişimler olmuştu ve şu an ister istemez dünyanın kaderini etkileyecek bir olayın içine dahil olmuştu.",
      "audio": "mira-kafasini-salladi-ses.mp3",
      "scene": "gelecek",
      "chapter": 5,
      "choices": [],
      "ending": true
    }
  },
  "layout": {
    "tanitim": {
      "x": 0,
      "y": -160
    },
    "birinci-bolum": {
      "x": 0,
      "y": 40
    },
    "uyandiginda-ses": {
      "x": 0,
      "y": 240
    },
    "1-annes1-2-1-yine-o-ruya-mi": {
      "x": -170,
      "y": 440
    },
    "yine-o-ruya-mi": {
      "x": 170,
      "y": 440
    },
    "1-miras2-1": {
      "x": -170,
      "y": 640
    },
    "gibi-gibi-benzer-bir-sey": {
      "x": 170,
      "y": 640
    },
    "bir-sure-ikisi-de-ses": {
      "x": 0,
      "y": 840
    },
    "1-pazardakikadin-1": {
      "x": 0,
      "y": 1040
    },
    "1-pazardakiadam-1": {
      "x": 0,
      "y": 1240
    },
    "2-pazardakikadin-2": {
      "x": 0,
      "y": 1440
    },
    "2-pazardakiadam-2": {
      "x": 0,
      "y": 1640
    },
    "saray-muhafizlari-son-zamanlarda-ses": {
      "x": 0,
      "y": 1840
    },
    "bolum-2-ses": {
      "x": 0,
      "y": 2040
    },
    "pazardan-dondukten-sonra-ses": {
      "x": 0,
      "y": 2240
    },
    "2-miras2-1": {
      "x": -170,
      "y": 2440
    },
    "2-miras1-1": {
      "x": 170,
      "y": 2440
    },
    "o-sirada-surekli-geceleri-ses": {
      "x": 0,
      "y": 2640
    },
    "4-yabanci-zep2": {
      "x": 0,
      "y": 2840
    },
    "ne-gecmisti-ne-olmustu-ses": {
      "x": 0,
      "y": 3040
    },
    "bolum-3-ses": {
      "x": 0,
      "y": 3240
    },
    "tas-kemerin-dogrudan-ses": {
      "x": 0,
      "y": 3440
    },
    "3-miras2-1": {
      "x": -170,
      "y": 3640
    },
    "3-miras1-1": {
      "x": 170,
      "y": 3640
    },
    "bir-anda-yere-savruldu-ses": {
      "x": 0,
      "y": 3840
    },
    "1-yabanci-zep1": {
      "x": 0,
      "y": 4040
    },
    "mira-dogruldu-ses": {
      "x": 0,
      "y": 4240
    },
    "4-mira-s2-1": {
      "x": -170,
      "y": 4440
    },
    "4-mira-s1-1": {
      "x": 170,
      "y": 4440
    },
    "2-yabanci-zeps2-1": {
      "x": -170,
      "y": 4640
    },
    "2-yabanci-zeps1-1": {
      "x": 170,
      "y": 4640
    },
    "4-mira-s2-2": {
      "x": 0,
      "y": 4840
    },
    "2-yabanci-zeps2-2": {
      "x": 0,
      "y": 5040
    },
    "hemen-ardindan-atli-ses": {
      "x": 0,
      "y": 5240
    },
    "5-mira-s2-1": {
      "x": -170,
      "y": 5440
    },
    "5-mira-s1-1": {
      "x": 170,
      "y": 5440
    },
    "3-yabanci-zeps4-1": {
      "x": -170,
      "y": 5640
    },
    "3-yabanci-zeps3-1": {
      "x": 170,
      "y": 5640
    },
    "5-mira-s2-2-retake": {
      "x": -170,
      "y": 5840
    },
    "5-mira-s1-2": {
      "x": 170,
      "y": 5840
    },
    "sesle-irkildi-ses": {
      "x": 0,
      "y": 6040
    },
    "ona-seslenen-ses": {
      "x": 0,
      "y": 6240
    },
    "1-lyra-1": {
      "x": 0,
      "y": 6440
    },
    "mira-donup-ses": {
      "x": 0,
      "y": 6640
    },
    "2-lyra-2": {
      "x": 0,
      "y": 6840
    },
    "3-lyras2-1": {
      "x": -170,
      "y": 7040
    },
    "6-mira-s1-1": {
      "x": 170,
      "y": 7040
    },
    "3-lyras1-1": {
      "x": 0,
      "y": 7240
    },
    "lyranin-sozleriyle-ses": {
      "x": 0,
      "y": 7440
    },
    "bolum-4": {
      "x": 0,
      "y": 7640
    },
    "1-zep1": {
      "x": 0,
      "y": 7840
    },
    "mira-yavasca-kafasini-ses": {
      "x": 0,
      "y": 8040
    },
    "2-zep2": {
      "x": 0,
      "y": 8240
    },
    "zep-tekrardan-onunla-ses": {
      "x": 0,
      "y": 8440
    },
    "3-zep3": {
      "x": 0,
      "y": 8640
    },
    "zep-in-sozleri-ile-ses": {
      "x": 0,
      "y": 8840
    },
    "7-mira-s1-1": {
      "x": -170,
      "y": 9040
    },
    "7-mira-s2-1": {
      "x": 170,
      "y": 9040
    },
    "4-zeps1-1": {
      "x": -170,
      "y": 9240
    },
    "4-zeps1-2": {
      "x": 170,
      "y": 9240
    },
    "7-mira-s1-2": {
      "x": -170,
      "y": 9440
    },
    "7-mira-s2-2": {
      "x": 170,
      "y": 9440
    },
    "8-mira1": {
      "x": 0,
      "y": 9640
    },
    "5-zep4": {
      "x": 0,
      "y": 9840
    },
    "mira-bu-yeni-ses": {
      "x": 0,
      "y": 10040
    },
    "6-zep5": {
      "x": 0,
      "y": 10240
    },
    "9-mira-s1-1": {
      "x": -170,
      "y": 10440
    },
    "9-mira-s2-1": {
      "x": 170,
      "y": 10440
    },
    "7-zeps2-1": {
      "x": 0,
      "y": 10640
    },
    "mira-baska-caresi-ses": {
      "x": 0,
      "y": 10840
    },
    "8-zep6": {
      "x": 0,
      "y": 11040
    },
    "mira-ilk-basta-ses": {
      "x": 0,
      "y": 11240
    },
    "10-mira2": {
      "x": 0,
      "y": 11440
    },
    "9-zep7": {
      "x": 0,
      "y": 11640
    },
    "mira-ona-tekrar-ses": {
      "x": 0,
      "y": 11840
    },
    "11-mira3": {
      "x": 0,
      "y": 12040
    },
    "10-zep8": {
      "x": 0,
      "y": 12240
    },
    "mira-bunu-duymasiyla-ses": {
      "x": 0,
      "y": 12440
    },
    "11-zep9": {
      "x": 0,
      "y": 12640
    },
    "5-bolum-ses": {
      "x": 0,
      "y": 12840
    },
    "12-zep10": {
      "x": 0,
      "y": 13040
    },
    "13-zep11": {
      "x": 0,
      "y": 13240
    },
    "bunu-dedi-ses": {
      "x": 0,
      "y": 13440
    },
    "14-zep12": {
      "x": 0,
      "y": 13640
    },
    "mira-anlik-duraksadi-ses": {
      "x": 0,
      "y": 13840
    },
    "15-zep13": {
      "x": 0,
      "y": 14040
    },
    "mira-sadece-ses": {
      "x": 0,
      "y": 14240
    },
    "16-zep14-retake": {
      "x": 0,
      "y": 14440
    },
    "17-zep15": {
      "x": 0,
      "y": 14640
    },
    "mira-bu-sozlerden-ses": {
      "x": 0,
      "y": 14840
    },
    "12-mira-s1-1": {
      "x": -170,
      "y": 15040
    },
    "12-mira-s2-1-retake": {
      "x": 170,
      "y": 15040
    },
    "18-zeps2-1": {
      "x": 0,
      "y": 15240
    },
    "19-zep16": {
      "x": 0,
      "y": 15440
    },
    "13-mira4": {
      "x": 0,
      "y": 15640
    },
    "12-mira-s1-2": {
      "x": 0,
      "y": 15840
    },
    "20-zep17": {
      "x": 0,
      "y": 16040
    },
    "14-mira5": {
      "x": 0,
      "y": 16240
    },
    "21-zep18": {
      "x": 0,
      "y": 16440
    },
    "mira-kafasini-salladi-ses": {
      "x": 0,
      "y": 16640
    }
  }
};
