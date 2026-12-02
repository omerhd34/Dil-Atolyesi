import { buildMcByLevel } from "@/data/games/content/shared";

export const tenseChangerByLevel = buildMcByLevel({
  A1: (mc) => [
    mc(
      "tc-a1-1",
      "Present Simple: She works every day. → Past Simple:",
      [
        "She worked every day.",
        "She is working every day.",
        "She works every day.",
        "She will work every day.",
      ],
      0,
      {
        hint: "Geniş zamandan geçmiş zamana: düzenli fiilde **-ed**; **works** → **worked**.",
      },
    ),
    mc(
      "tc-a1-2",
      "Present Simple: They play football. → Present Continuous:",
      [
        "They are playing football.",
        "They played football.",
        "They play football.",
        "They will play football.",
      ],
      0,
      {
        hint: "Şu an için **be + V-ing**: **They are playing** football.",
      },
    ),
    mc(
      "tc-a1-3",
      "Present Simple: I drink milk. → Past Simple:",
      [
        "I drank milk.",
        "I am drinking milk.",
        "I have drunk milk.",
        "I will drink milk.",
      ],
      0,
      {
        hint: "**drink** fiilinin geçmiş zaman (V2) hali **drank** olur.",
      },
    ),
    mc(
      "tc-a1-4",
      "Present Simple: He goes to school. → Present Continuous:",
      [
        "Omer is going to school.",
        "Omer went to school.",
        "Omer has gone to school.",
        "Omer goes to school.",
      ],
      0,
      {
        hint: "Şu anki eylem için **is + V-ing** kullanılır: **is going**.",
      },
    ),
    mc(
      "tc-a1-5",
      "Present Simple: We eat breakfast. → Past Simple:",
      [
        "We ate breakfast.",
        "We are eating breakfast.",
        "We have eaten breakfast.",
        "We will eat breakfast.",
      ],
      0,
      {
        hint: "**eat** fiilinin 2. hali **ate** şeklindedir.",
      },
    ),
    mc(
      "tc-a1-6",
      "Present Simple: She reads a book. → Present Continuous:",
      [
        "She is reading a book.",
        "She read a book.",
        "She has read a book.",
        "She reads a book.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **is reading** kalıbı kullanılır.",
      },
    ),
    mc(
      "tc-a1-7",
      "Present Simple: They live in Ankara. → Past Simple:",
      [
        "They lived in Ankara.",
        "They are living in Ankara.",
        "They have lived in Ankara.",
        "They will live in Ankara.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **-ed** alır: **lived**.",
      },
    ),
    mc(
      "tc-a1-8",
      "Present Simple: I watch TV. → Present Continuous:",
      [
        "I am watching TV.",
        "I watched TV.",
        "I have watched TV.",
        "I watch TV.",
      ],
      0,
      {
        hint: "Ben şimdiki zamanı için **am watching** kullanılır.",
      },
    ),
    mc(
      "tc-a1-9",
      "Present Simple: He writes a letter. → Past Simple:",
      [
        "Omer wrote a letter.",
        "Omer is writing a letter.",
        "Omer has written a letter.",
        "Omer will write a letter.",
      ],
      0,
      {
        hint: "**write** düzensiz fiildir, geçmiş hali **wrote** olur.",
      },
    ),
    mc(
      "tc-a1-10",
      "Present Simple: You swim in the pool. → Present Continuous:",
      [
        "You are swimming in the pool.",
        "You swam in the pool.",
        "You have swum in the pool.",
        "You swim in the pool.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **are swimming** tercih edilir.",
      },
    ),
    mc(
      "tc-a1-11",
      "Present Simple: The dog runs fast. → Past Simple:",
      [
        "The dog ran fast.",
        "The dog is running fast.",
        "The dog has run fast.",
        "The dog will run fast.",
      ],
      0,
      {
        hint: "**run** fiilinin geçmiş zaman hali **ran** şeklindedir.",
      },
    ),
    mc(
      "tc-a1-12",
      "Present Simple: We clean the house. → Present Continuous:",
      [
        "We are cleaning the house.",
        "We cleaned the house.",
        "We have cleaned the house.",
        "We clean the house.",
      ],
      0,
      {
        hint: "Şimdiki zaman yapısı **are cleaning** şeklindedir.",
      },
    ),
    mc(
      "tc-a1-13",
      "Present Simple: She speaks English. → Past Simple:",
      [
        "She spoke English.",
        "She is speaking English.",
        "She has spoken English.",
        "She will speak English.",
      ],
      0,
      {
        hint: "**speak** fiilinin geçmiş hali **spoke** olur.",
      },
    ),
    mc(
      "tc-a1-14",
      "Present Simple: They cook dinner. → Present Continuous:",
      [
        "They are cooking dinner.",
        "They cooked dinner.",
        "They have cooked dinner.",
        "They cook dinner.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **are cooking** kullanılır.",
      },
    ),
    mc(
      "tc-a1-15",
      "Present Simple: I buy a car. → Past Simple:",
      [
        "I bought a car.",
        "I am buying a car.",
        "I have bought a car.",
        "I will buy a car.",
      ],
      0,
      {
        hint: "**buy** fiilinin geçmiş hali **bought** şeklindedir.",
      },
    ),
    mc(
      "tc-a1-16",
      "Present Simple: He listens to music. → Present Continuous:",
      [
        "Omer is listening to music.",
        "Omer listened to music.",
        "Omer has listened to music.",
        "Omer listens to music.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **is listening** kullanılır.",
      },
    ),
    mc(
      "tc-a1-17",
      "Present Simple: We play tennis. → Past Simple:",
      [
        "We played tennis.",
        "We are playing tennis.",
        "We have played tennis.",
        "We will play tennis.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **-ed** alır: **played**.",
      },
    ),
    mc(
      "tc-a1-18",
      "Present Simple: She sings a song. → Present Continuous:",
      [
        "She is singing a song.",
        "She sang a song.",
        "She has sung a song.",
        "She sings a song.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **is singing** kullanılır.",
      },
    ),
    mc(
      "tc-a1-19",
      "Present Simple: They open the door. → Past Simple:",
      [
        "They opened the door.",
        "They are opening the door.",
        "They have opened the door.",
        "They will open the door.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **opened** olur.",
      },
    ),
    mc(
      "tc-a1-20",
      "Present Simple: I wash my hands. → Present Continuous:",
      [
        "I am washing my hands.",
        "I washed my hands.",
        "I have washed my hands.",
        "I wash my hands.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **am washing** kullanılır.",
      },
    ),
    mc(
      "tc-a1-21",
      "Present Simple: He drinks tea. → Past Simple:",
      [
        "Omer drank tea.",
        "Omer is drinking tea.",
        "Omer has drunk tea.",
        "Omer will drink tea.",
      ],
      0,
      {
        hint: "**drink** fiilinin geçmiş hali **drank** olur.",
      },
    ),
    mc(
      "tc-a1-22",
      "Present Simple: We walk in the park. → Present Continuous:",
      [
        "We are walking in the park.",
        "We walked in the park.",
        "We have walked in the park.",
        "We walk in the park.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **are walking** kullanılır.",
      },
    ),
    mc(
      "tc-a1-23",
      "Present Simple: She closes the window. → Past Simple:",
      [
        "She closed the window.",
        "She is closing the window.",
        "She has closed the window.",
        "She will close the window.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **closed** olur.",
      },
    ),
    mc(
      "tc-a1-24",
      "Present Simple: They study math. → Present Continuous:",
      [
        "They are studying math.",
        "They studied math.",
        "They have studied math.",
        "They study math.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **are studying** kullanılır.",
      },
    ),
    mc(
      "tc-a1-25",
      "Present Simple: I sell fruit. → Past Simple:",
      [
        "I sold fruit.",
        "I am selling fruit.",
        "I have sold fruit.",
        "I will sell fruit.",
      ],
      0,
      {
        hint: "**sell** fiilinin geçmiş hali **sold** olur.",
      },
    ),
    mc(
      "tc-a1-26",
      "Present Simple: He paints a picture. → Present Continuous:",
      [
        "Omer is painting a picture.",
        "Omer painted a picture.",
        "Omer has painted a picture.",
        "Omer paints a picture.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **is painting** kullanılır.",
      },
    ),
    mc(
      "tc-a1-27",
      "Present Simple: We travel to London. → Past Simple:",
      [
        "We traveled to London.",
        "We are traveling to London.",
        "We have traveled to London.",
        "We will travel to London.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **traveled** olur.",
      },
    ),
    mc(
      "tc-a1-28",
      "Present Simple: She helps her mother. → Present Continuous:",
      [
        "She is helping her mother.",
        "She helped her mother.",
        "She has helped her mother.",
        "She helps her mother.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **is helping** kullanılır.",
      },
    ),
    mc(
      "tc-a1-29",
      "Present Simple: They jump high. → Past Simple:",
      [
        "They jumped high.",
        "They are jumping high.",
        "They have jumped high.",
        "They will jump high.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **jumped** olur.",
      },
    ),
    mc(
      "tc-a1-30",
      "Present Simple: I sleep early. → Present Continuous:",
      [
        "I am sleeping early.",
        "I slept early.",
        "I have slept early.",
        "I sleep early.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **am sleeping** kullanılır.",
      },
    ),
    mc(
      "tc-a1-31",
      "Present Simple: He meets his friend. → Past Simple:",
      [
        "Omer met his friend.",
        "Omer is meeting his friend.",
        "Omer has met his friend.",
        "Omer will meet his friend.",
      ],
      0,
      {
        hint: "**meet** fiilinin geçmiş hali **met** olur.",
      },
    ),
    mc(
      "tc-a1-32",
      "Present Simple: We work hard. → Present Continuous:",
      [
        "We are working hard.",
        "We worked hard.",
        "We have worked hard.",
        "We work hard.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **are working** kullanılır.",
      },
    ),
    mc(
      "tc-a1-33",
      "Present Simple: She listens to the teacher. → Past Simple:",
      [
        "She listened to the teacher.",
        "She is listening to the teacher.",
        "She has listened to the teacher.",
        "She will listen to the teacher.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **listened** olur.",
      },
    ),
    mc(
      "tc-a1-34",
      "Present Simple: They look at the stars. → Present Continuous:",
      [
        "They are looking at the stars.",
        "They looked at the stars.",
        "They have looked at the stars.",
        "They look at the stars.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **are looking** kullanılır.",
      },
    ),
    mc(
      "tc-a1-35",
      "Present Simple: I catch the ball. → Past Simple:",
      [
        "I caught the ball.",
        "I am catching the ball.",
        "I have caught the ball.",
        "I will catch the ball.",
      ],
      0,
      {
        hint: "**catch** fiilinin geçmiş hali **caught** olur.",
      },
    ),
    mc(
      "tc-a1-36",
      "Present Simple: He draws a house. → Present Continuous:",
      [
        "Omer is drawing a house.",
        "Omer drew a house.",
        "Omer has drawn a house.",
        "Omer draws a house.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **is drawing** kullanılır.",
      },
    ),
    mc(
      "tc-a1-37",
      "Present Simple: We answer the phone. → Past Simple:",
      [
        "We answered the phone.",
        "We are answering the phone.",
        "We have answered the phone.",
        "We will answer the phone.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **answered** olur.",
      },
    ),
    mc(
      "tc-a1-38",
      "Present Simple: She climbs the tree. → Present Continuous:",
      [
        "She is climbing the tree.",
        "She climbed the tree.",
        "She has climbed the tree.",
        "She climbs the tree.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **is climbing** kullanılır.",
      },
    ),
    mc(
      "tc-a1-39",
      "Present Simple: They push the box. → Past Simple:",
      [
        "They pushed the box.",
        "They are pushing the box.",
        "They have pushed the box.",
        "They will push the box.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **pushed** olur.",
      },
    ),
    mc(
      "tc-a1-40",
      "Present Simple: I pull the door. → Present Continuous:",
      [
        "I am pulling the door.",
        "I pulled the door.",
        "I have pulled the door.",
        "I pull the door.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **am pulling** kullanılır.",
      },
    ),
    mc(
      "tc-a1-41",
      "Present Simple: He loses his key. → Past Simple:",
      [
        "Omer lost his key.",
        "Omer is losing his key.",
        "Omer has lost his key.",
        "Omer will lose his key.",
      ],
      0,
      {
        hint: "**lose** fiilinin geçmiş hali **lost** olur.",
      },
    ),
    mc(
      "tc-a1-42",
      "Present Simple: We count the money. → Present Continuous:",
      [
        "We are counting the money.",
        "We counted the money.",
        "We have counted the money.",
        "We count the money.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **are counting** kullanılır.",
      },
    ),
    mc(
      "tc-a1-43",
      "Present Simple: She finds a pen. → Past Simple:",
      [
        "She found a pen.",
        "She is finding a pen.",
        "She has found a pen.",
        "She will find a pen.",
      ],
      0,
      {
        hint: "**find** fiilinin geçmiş hali **found** olur.",
      },
    ),
    mc(
      "tc-a1-44",
      "Present Simple: They build a wall. → Present Continuous:",
      [
        "They are building a wall.",
        "They built a wall.",
        "They have built a wall.",
        "They build a wall.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **are building** kullanılır.",
      },
    ),
    mc(
      "tc-a1-45",
      "Present Simple: I show my ticket. → Past Simple:",
      [
        "I showed my ticket.",
        "I am showing my ticket.",
        "I have shown my ticket.",
        "I will show my ticket.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **showed** olur.",
      },
    ),
    mc(
      "tc-a1-46",
      "Present Simple: He asks a question. → Present Continuous:",
      [
        "Omer is asking a question.",
        "Omer asked a question.",
        "Omer has asked a question.",
        "Omer asks a question.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **is asking** kullanılır.",
      },
    ),
    mc(
      "tc-a1-47",
      "Present Simple: We answer correctly. → Past Simple:",
      [
        "We answered correctly.",
        "We are answering correctly.",
        "We have answered correctly.",
        "We will answer correctly.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **answered** olur.",
      },
    ),
    mc(
      "tc-a1-48",
      "Present Simple: She starts the car. → Present Continuous:",
      [
        "She is starting the car.",
        "She started the car.",
        "She has started the car.",
        "She starts the car.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **is starting** kullanılır.",
      },
    ),
    mc(
      "tc-a1-49",
      "Present Simple: They finish the game. → Past Simple:",
      [
        "They finished the game.",
        "They are finishing the game.",
        "They have finished the game.",
        "They will finish the game.",
      ],
      0,
      {
        hint: "Düzenli fiil geçmiş zamanda **finished** olur.",
      },
    ),
    mc(
      "tc-a1-50",
      "Present Simple: I turn off the light. → Present Continuous:",
      [
        "I am turning off the light.",
        "I turned off the light.",
        "I have turned off the light.",
        "I turn off the light.",
      ],
      0,
      {
        hint: "Şimdiki zaman için **am turning off** kullanılır.",
      },
    ),
  ],
  A2: (mc) => [
    mc(
      "tc-a2-1",
      "Past Simple: I studied English. → Present Perfect:",
      [
        "I have studied English.",
        "I study English.",
        "I am studying English.",
        "I had studied English.",
      ],
      0,
      {
        hint: "Deneyim için **have/has + V3**: **I have studied** English.",
      },
    ),
    mc(
      "tc-a2-2",
      "Present Continuous: She is cooking. → Past Continuous:",
      ["She was cooking.", "She cooked.", "She has cooked.", "She cooks."],
      0,
      {
        hint: "Geçmişte belirli anda süren: **was/were + V-ing** → **She was cooking**.",
      },
    ),
    mc(
      "tc-a2-3",
      "Present Simple: We go to the beach. → Future Simple:",
      [
        "We will go to the beach.",
        "We went to the beach.",
        "We have gone to the beach.",
        "We go to the beach.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-4",
      "Present Simple: He plays football. → Present Perfect:",
      [
        "Omer has played football.",
        "Omer played football.",
        "Omer is playing football.",
        "Omer had played football.",
      ],
      0,
      {
        hint: "Üçüncü tekil şahıs için **has + V3**: **He has played**.",
      },
    ),
    mc(
      "tc-a2-5",
      "Present Simple: They clean the room. → Past Continuous:",
      [
        "They were cleaning the room.",
        "They cleaned the room.",
        "They have cleaned the room.",
        "They are cleaning the room.",
      ],
      0,
      {
        hint: "Çoğul geçmiş süregelen eylem için **were + V-ing** kullanılır.",
      },
    ),
    mc(
      "tc-a2-6",
      "Present Simple: I buy a new phone. → Future Simple:",
      [
        "I will buy a new phone.",
        "I bought a new phone.",
        "I have bought a new phone.",
        "I buy a new phone.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-7",
      "Present Simple: She visits Paris. → Present Perfect:",
      [
        "She has visited Paris.",
        "She visited Paris.",
        "She is visiting Paris.",
        "She visits Paris.",
      ],
      0,
      {
        hint: "Deneyim anlatırken **has + V3** tercih edilir.",
      },
    ),
    mc(
      "tc-a2-8",
      "Past Simple: You read a book. → Past Continuous:",
      [
        "You were reading a book.",
        "You read a book.",
        "You have read a book.",
        "You are reading a book.",
      ],
      0,
      {
        hint: "Geçmişte süren eylem için **were reading** kullanılır.",
      },
    ),
    mc(
      "tc-a2-9",
      "Present Simple: We eat pizza. → Future Simple:",
      [
        "We will eat pizza.",
        "We ate pizza.",
        "We have eaten pizza.",
        "We eat pizza.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-10",
      "Present Simple: He writes a letter. → Present Perfect:",
      [
        "Omer has written a letter.",
        "Omer wrote a letter.",
        "Omer is writing a letter.",
        "Omer writes a letter.",
      ],
      0,
      {
        hint: "Tamamlanmış deneyim için **has written** kullanılır.",
      },
    ),
    mc(
      "tc-a2-11",
      "Present Simple: I sleep. → Past Continuous:",
      ["I was sleeping.", "I slept.", "I have slept.", "I am sleeping."],
      0,
      {
        hint: "Geçmişteki kesintisiz an için **was sleeping** kullanılır.",
      },
    ),
    mc(
      "tc-a2-12",
      "Present Simple: She sells her car. → Future Simple:",
      [
        "She will sell her car.",
        "She sold her car.",
        "She has sold her car.",
        "She sells her car.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-13",
      "Present Simple: They see this film. → Present Perfect:",
      [
        "They have seen this film.",
        "They saw this film.",
        "They are seeing this film.",
        "They see this film.",
      ],
      0,
      {
        hint: "Deneyim belirtmek için **have seen** kullanılır.",
      },
    ),
    mc(
      "tc-a2-14",
      "Present Simple: We work in the garden. → Past Continuous:",
      [
        "We were working in the garden.",
        "We worked in the garden.",
        "We have worked in the garden.",
        "We are working in the garden.",
      ],
      0,
      {
        hint: "Geçmiş süregelen eylem için **were working** kullanılır.",
      },
    ),
    mc(
      "tc-a2-15",
      "Present Simple: He meets his boss. → Future Simple:",
      [
        "Omer will meet his boss.",
        "Omer met his boss.",
        "Omer has met his boss.",
        "Omer meets his boss.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-16",
      "Present Simple: I lose my wallet. → Present Perfect:",
      [
        "I have lost my wallet.",
        "I lost my wallet.",
        "I am losing my wallet.",
        "I had lost my wallet.",
      ],
      0,
      {
        hint: "Etkisi süren geçmiş olay için **have lost** kullanılır.",
      },
    ),
    mc(
      "tc-a2-17",
      "Present Simple: She paints the wall. → Past Continuous:",
      [
        "She was painting the wall.",
        "She painted the wall.",
        "She has painted the wall.",
        "She paints the wall.",
      ],
      0,
      {
        hint: "Sürekli devam eden geçmiş eylem için **was painting** kullanılır.",
      },
    ),
    mc(
      "tc-a2-18",
      "Present Simple: They travel to Spain. → Future Simple:",
      [
        "They will travel to Spain.",
        "They traveled to Spain.",
        "They have traveled to Spain.",
        "They travel to Spain.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-19",
      "Present Simple: You hear this song. → Present Perfect:",
      [
        "You have heard this song.",
        "You heard this song.",
        "You are hearing this song.",
        "You hear this song.",
      ],
      0,
      {
        hint: "Deneyim için **have heard** kullanılır.",
      },
    ),
    mc(
      "tc-a2-20",
      "Present Simple: He runs in the park. → Past Continuous:",
      [
        "Omer was running in the park.",
        "Omer ran in the park.",
        "Omer has run in the park.",
        "Omer is running in the park.",
      ],
      0,
      {
        hint: "Geçmişteki anlık süreç için **was running** kullanılır.",
      },
    ),
    mc(
      "tc-a2-21",
      "Present Simple: We cook dinner. → Future Simple:",
      [
        "We will cook dinner.",
        "We cooked dinner.",
        "We have cooked dinner.",
        "We cook dinner.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-22",
      "Past Simple: I read that book. → Present Perfect:",
      [
        "I have read that book.",
        "I read that book.",
        "I am reading that book.",
        "I had read that book.",
      ],
      0,
      {
        hint: "Okuma deneyimi için **have read** kullanılır.",
      },
    ),
    mc(
      "tc-a2-23",
      "Present Simple: She swims in the sea. → Past Continuous:",
      [
        "She was swimming in the sea.",
        "She swam in the sea.",
        "She has swum in the sea.",
        "She swims in the sea.",
      ],
      0,
      {
        hint: "Süregelen geçmiş eylem için **was swimming** kullanılır.",
      },
    ),
    mc(
      "tc-a2-24",
      "Present Simple: They start a new course. → Future Simple:",
      [
        "They will start a new course.",
        "They started a new course.",
        "They have started a new course.",
        "They start a new course.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-25",
      "Present Simple: He finds his key. → Present Perfect:",
      [
        "Omer has found his key.",
        "Omer found his key.",
        "Omer is finding his key.",
        "Omer finds his key.",
      ],
      0,
      {
        hint: "Sonucu güncel olan eylem için **has found** kullanılır.",
      },
    ),
    mc(
      "tc-a2-26",
      "Present Simple: We watch a movie. → Past Continuous:",
      [
        "We were watching a movie.",
        "We watched a movie.",
        "We have watched a movie.",
        "We are watching a movie.",
      ],
      0,
      {
        hint: "Geçmişteki o anki izleme süreci için **were watching** kullanılır.",
      },
    ),
    mc(
      "tc-a2-27",
      "Present Simple: I clean my room. → Future Simple:",
      [
        "I will clean my room.",
        "I cleaned my room.",
        "I have cleaned my room.",
        "I clean my room.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-28",
      "Present Simple: She breaks a glass. → Present Perfect:",
      [
        "She has broken a glass.",
        "She broke a glass.",
        "She is breaking a glass.",
        "She breaks a glass.",
      ],
      0,
      {
        hint: "Etkisi süren kaza için **has broken** kullanılır.",
      },
    ),
    mc(
      "tc-a2-29",
      "Present Simple: They listen to music. → Past Continuous:",
      [
        "They were listening to music.",
        "They listened to music.",
        "They have listened to music.",
        "They are listening to music.",
      ],
      0,
      {
        hint: "Geçmiş sürece dikkat çekmek için **were listening** kullanılır.",
      },
    ),
    mc(
      "tc-a2-30",
      "Present Simple: He visits his grandparents. → Future Simple:",
      [
        "Omer will visit his grandparents.",
        "Omer visited his grandparents.",
        "Omer has visited his grandparents.",
        "Omer visits his grandparents.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-31",
      "Present Simple: You eat sushi. → Present Perfect:",
      [
        "You have eaten sushi.",
        "You ate sushi.",
        "You are eating sushi.",
        "You eat sushi.",
      ],
      0,
      {
        hint: "Yemek deneyimi için **have eaten** kullanılır.",
      },
    ),
    mc(
      "tc-a2-32",
      "Present Simple: I wait for the bus. → Past Continuous:",
      [
        "I was waiting for the bus.",
        "I waited for the bus.",
        "I have waited for the bus.",
        "I am waiting for the bus.",
      ],
      0,
      {
        hint: "Geçmişteki bekleme süreci için **was waiting** kullanılır.",
      },
    ),
    mc(
      "tc-a2-33",
      "Present Simple: She buys a new dress. → Future Simple:",
      [
        "She will buy a new dress.",
        "She bought a new dress.",
        "She has bought a new dress.",
        "She buys a new dress.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-34",
      "Present Simple: They finish their homework. → Present Perfect:",
      [
        "They have finished their homework.",
        "They finished their homework.",
        "They are finishing their homework.",
        "They finish their homework.",
      ],
      0,
      {
        hint: "Tamamlanmış iş için **have finished** kullanılır.",
      },
    ),
    mc(
      "tc-a2-35",
      "Present Simple: We play football. → Past Continuous:",
      [
        "We were playing football.",
        "We played football.",
        "We have played football.",
        "We are playing football.",
      ],
      0,
      {
        hint: "Geçmişteki o anlık oyun süreci için **were playing** kullanılır.",
      },
    ),
    mc(
      "tc-a2-36",
      "Present Simple: He paints his house. → Future Simple:",
      [
        "Omer will paint his house.",
        "Omer painted his house.",
        "Omer has painted his house.",
        "Omer paints his house.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-37",
      "Present Simple: I meet a famous actor. → Present Perfect:",
      [
        "I have met a famous actor.",
        "I met a famous actor.",
        "I am meeting a famous actor.",
        "I had met a famous actor.",
      ],
      0,
      {
        hint: "Hayat boyu deneyim için **have met** kullanılır.",
      },
    ),
    mc(
      "tc-a2-38",
      "Present Simple: She talks on the phone. → Past Continuous:",
      [
        "She was talking on the phone.",
        "She talked on the phone.",
        "She has talked on the phone.",
        "She is talking on the phone.",
      ],
      0,
      {
        hint: "Geçmişteki telefon konuşması süreci için **was talking** kullanılır.",
      },
    ),
    mc(
      "tc-a2-39",
      "Present Simple: They sell their old house. → Future Simple:",
      [
        "They will sell their old house.",
        "They sold their old house.",
        "They have sold their old house.",
        "They sell their old house.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-40",
      "Present Simple: You lose your keys. → Present Perfect:",
      [
        "You have lost your keys.",
        "You lost your keys.",
        "You are losing your keys.",
        "You had lost your keys.",
      ],
      0,
      {
        hint: "Durumu devam eden kayıp için **have lost** kullanılır.",
      },
    ),
    mc(
      "tc-a2-41",
      "Present Simple: I study for the exam. → Past Continuous:",
      [
        "I was studying for the exam.",
        "I studied for the exam.",
        "I have studied for the exam.",
        "I am studying for the exam.",
      ],
      0,
      {
        hint: "Geçmişte uzun süren çalışma için **was studying** kullanılır.",
      },
    ),
    mc(
      "tc-a2-42",
      "Present Simple: We travel abroad. → Future Simple:",
      [
        "We will travel abroad.",
        "We traveled abroad.",
        "We have traveled abroad.",
        "We travel abroad.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-43",
      "Present Simple: He sees a lion. → Present Perfect:",
      [
        "Omer has seen a lion.",
        "Omer saw a lion.",
        "Omer is seeing a lion.",
        "Omer sees a lion.",
      ],
      0,
      {
        hint: "Görme deneyimi için **has seen** kullanılır.",
      },
    ),
    mc(
      "tc-a2-44",
      "Present Simple: She cries. → Past Continuous:",
      ["She was crying.", "She cried.", "She has cried.", "She is crying."],
      0,
      {
        hint: "Geçmişteki ağlama süreci için **was crying** kullanılır.",
      },
    ),
    mc(
      "tc-a2-45",
      "Present Simple: They buy a new car. → Future Simple:",
      [
        "They will buy a new car.",
        "They bought a new car.",
        "They have bought a new car.",
        "They buy a new car.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-46",
      "Present Simple: I write a book. → Present Perfect:",
      [
        "I have written a book.",
        "I wrote a book.",
        "I am writing a book.",
        "I had written a book.",
      ],
      0,
      {
        hint: "Yazarlık deneyimi için **have written** kullanılır.",
      },
    ),
    mc(
      "tc-a2-47",
      "Present Simple: You run fast. → Past Continuous:",
      [
        "You were running fast.",
        "You ran fast.",
        "You have run fast.",
        "You are running fast.",
      ],
      0,
      {
        hint: "Geçmişteki koşu süreci için **were running** kullanılır.",
      },
    ),
    mc(
      "tc-a2-48",
      "Present Simple: He opens a bank account. → Future Simple:",
      [
        "Omer will open a bank account.",
        "Omer opened a bank account.",
        "Omer has opened a bank account.",
        "Omer opens a bank account.",
      ],
      0,
      {
        hint: "Gelecek için **will + yalın fiil**: plan/anons yerine **Future Simple** biçimini seç.",
      },
    ),
    mc(
      "tc-a2-49",
      "Present Simple: She climbs a mountain. → Present Perfect:",
      [
        "She has climbed a mountain.",
        "She climbed a mountain.",
        "She is climbing a mountain.",
        "She climbs a mountain.",
      ],
      0,
      {
        hint: "Dağa tırmanma deneyimi için **has climbed** kullanılır.",
      },
    ),
    mc(
      "tc-a2-50",
      "Present Simple: We clean the kitchen. → Past Continuous:",
      [
        "We were cleaning the kitchen.",
        "We cleaned the kitchen.",
        "We have cleaned the kitchen.",
        "We are cleaning the kitchen.",
      ],
      0,
      {
        hint: "Geçmişteki temizlik süreci için **were cleaning** kullanılır.",
      },
    ),
  ],
  B1: (mc) => [
    mc(
      "tc-b1-1",
      "Present Simple: You analyze the data. → Present Continuous:",
      [
        "You are analyzing the data.",
        "You analyze the data.",
        "You analyzed the data.",
        "You have analyzed the data.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-2",
      "Past Simple: We expanded the business. → Present Perfect:",
      [
        "We have expanded the business.",
        "We expand the business.",
        "We are expanding the business.",
        "We expanded the business.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b1-3",
      "Present Continuous: They are measuring the temperature. → Past Continuous:",
      [
        "They were measuring the temperature.",
        "They measure the temperature.",
        "They are measuring the temperature.",
        "They measured the temperature.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b1-4",
      "Present Perfect: He has observed the experiment. → Present Perfect Continuous:",
      [
        "Omer has been observing the experiment.",
        "Omer observes the experiment.",
        "Omer is observing the experiment.",
        "Omer observed the experiment.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b1-5",
      "Future Simple: She will handle the complaint. → Future Continuous:",
      [
        "She will be handling the complaint.",
        "She handles the complaint.",
        "She is handling the complaint.",
        "She handled the complaint.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-6",
      "Past Perfect: The engineer had rebuilt the bridge. → Past Simple:",
      [
        "The engineer rebuilt the bridge.",
        "The engineer rebuilds the bridge.",
        "The engineer is rebuilding the bridge.",
        "The engineer has rebuilt the bridge.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b1-7",
      "Present Simple: The nurses design a new logo. → Present Continuous:",
      [
        "The nurses are designing a new logo.",
        "The nurses design a new logo.",
        "The nurses designed a new logo.",
        "The nurses have designed a new logo.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-8",
      "Past Simple: Our team explained the rules. → Present Perfect:",
      [
        "Our team have explained the rules.",
        "Our team explain the rules.",
        "Our team are explaining the rules.",
        "Our team explained the rules.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b1-9",
      "Present Continuous: My cousin is comparing the results. → Past Continuous:",
      [
        "My cousin was comparing the results.",
        "My cousin compares the results.",
        "My cousin is comparing the results.",
        "My cousin compared the results.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b1-10",
      "Present Perfect: The volunteers have discovered a solution. → Present Perfect Continuous:",
      [
        "The volunteers have been discovering a solution.",
        "The volunteers discover a solution.",
        "The volunteers are discovering a solution.",
        "The volunteers discovered a solution.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b1-11",
      "Future Simple: The director will train new staff. → Future Continuous:",
      [
        "The director will be training new staff.",
        "The director trains new staff.",
        "The director is training new staff.",
        "The director trained new staff.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-12",
      "Past Perfect: Two students had encouraged the team. → Past Simple:",
      [
        "Two students encouraged the team.",
        "Two students encourage the team.",
        "Two students are encouraging the team.",
        "Two students have encouraged the team.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b1-13",
      "Present Simple: The guests operate the machine. → Present Continuous:",
      [
        "The guests are operating the machine.",
        "The guests operate the machine.",
        "The guests operated the machine.",
        "The guests have operated the machine.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-14",
      "Past Simple: The driver respected the deadline. → Present Perfect:",
      [
        "The driver has respected the deadline.",
        "The driver respects the deadline.",
        "The driver is respecting the deadline.",
        "The driver respected the deadline.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b1-15",
      "Present Continuous: The chef is delivering the package. → Past Continuous:",
      [
        "The chef was delivering the package.",
        "The chef delivers the package.",
        "The chef is delivering the package.",
        "The chef delivered the package.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b1-16",
      "Present Perfect: The musicians have restored the painting. → Present Perfect Continuous:",
      [
        "The musicians have been restoring the painting.",
        "The musicians restore the painting.",
        "The musicians are restoring the painting.",
        "The musicians restored the painting.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b1-17",
      "Future Simple: The researchers will install the equipment. → Future Continuous:",
      [
        "The researchers will be installing the equipment.",
        "The researchers install the equipment.",
        "The researchers are installing the equipment.",
        "The researchers installed the equipment.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-18",
      "Past Perfect: The athletes had selected a candidate. → Past Simple:",
      [
        "The athletes selected a candidate.",
        "The athletes select a candidate.",
        "The athletes are selecting a candidate.",
        "The athletes have selected a candidate.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b1-19",
      "Present Simple: The board corrects the errors. → Present Continuous:",
      [
        "The board is correcting the errors.",
        "The board corrects the errors.",
        "The board corrected the errors.",
        "The board has corrected the errors.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-20",
      "Past Simple: The clients maintained the system. → Present Perfect:",
      [
        "The clients have maintained the system.",
        "The clients maintain the system.",
        "The clients are maintaining the system.",
        "The clients maintained the system.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b1-21",
      "Present Continuous: The farmers are rejecting the offer. → Past Continuous:",
      [
        "The farmers were rejecting the offer.",
        "The farmers reject the offer.",
        "The farmers are rejecting the offer.",
        "The farmers rejected the offer.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b1-22",
      "Present Perfect: The editors have reviewed the contract. → Present Perfect Continuous:",
      [
        "The editors have been reviewing the contract.",
        "The editors review the contract.",
        "The editors are reviewing the contract.",
        "The editors reviewed the contract.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b1-23",
      "Future Simple: The guards will approve the proposal. → Future Continuous:",
      [
        "The guards will be approving the proposal.",
        "The guards approve the proposal.",
        "The guards are approving the proposal.",
        "The guards approved the proposal.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-24",
      "Past Perfect: The interns had confirmed the booking. → Past Simple:",
      [
        "The interns confirmed the booking.",
        "The interns confirm the booking.",
        "The interns are confirming the booking.",
        "The interns have confirmed the booking.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b1-25",
      "Present Simple: I predict the outcome. → Present Continuous:",
      [
        "I am predicting the outcome.",
        "I predict the outcome.",
        "I predicted the outcome.",
        "I have predicted the outcome.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-26",
      "Past Simple: You adapted the plan. → Present Perfect:",
      [
        "You have adapted the plan.",
        "You adapt the plan.",
        "You are adapting the plan.",
        "You adapted the plan.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b1-27",
      "Present Continuous: We are improving the design. → Past Continuous:",
      [
        "We were improving the design.",
        "We improve the design.",
        "We are improving the design.",
        "We improved the design.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b1-28",
      "Present Perfect: They have recovered from the injury. → Present Perfect Continuous:",
      [
        "They have been recovering from the injury.",
        "They recover from the injury.",
        "They are recovering from the injury.",
        "They recovered from the injury.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b1-29",
      "Future Simple: He will monitor the network. → Future Continuous:",
      [
        "Omer will be monitoring the network.",
        "Omer monitors the network.",
        "Omer is monitoring the network.",
        "Omer monitored the network.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-30",
      "Past Perfect: She had prepared the presentation. → Past Simple:",
      [
        "She prepared the presentation.",
        "She prepares the presentation.",
        "She is preparing the presentation.",
        "She has prepared the presentation.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b1-31",
      "Present Simple: The engineer reduces the costs. → Present Continuous:",
      [
        "The engineer is reducing the costs.",
        "The engineer reduces the costs.",
        "The engineer reduced the costs.",
        "The engineer has reduced the costs.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-32",
      "Past Simple: The nurses discussed the budget. → Present Perfect:",
      [
        "The nurses have discussed the budget.",
        "The nurses discuss the budget.",
        "The nurses are discussing the budget.",
        "The nurses discussed the budget.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b1-33",
      "Present Continuous: Our team are verifying the details. → Past Continuous:",
      [
        "Our team were verifying the details.",
        "Our team verify the details.",
        "Our team are verifying the details.",
        "Our team verified the details.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b1-34",
      "Present Perfect: My cousin has evaluated the performance. → Present Perfect Continuous:",
      [
        "My cousin has been evaluating the performance.",
        "My cousin evaluates the performance.",
        "My cousin is evaluating the performance.",
        "My cousin evaluated the performance.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b1-35",
      "Future Simple: The volunteers will protect the environment. → Future Continuous:",
      [
        "The volunteers will be protecting the environment.",
        "The volunteers protect the environment.",
        "The volunteers are protecting the environment.",
        "The volunteers protected the environment.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-36",
      "Past Perfect: The director had replaced the filter. → Past Simple:",
      [
        "The director replaced the filter.",
        "The director replaces the filter.",
        "The director is replacing the filter.",
        "The director has replaced the filter.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b1-37",
      "Present Simple: Two students organize the event. → Present Continuous:",
      [
        "Two students are organizing the event.",
        "Two students organize the event.",
        "Two students organized the event.",
        "Two students have organized the event.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-38",
      "Past Simple: The guests translated the document. → Present Perfect:",
      [
        "The guests have translated the document.",
        "The guests translate the document.",
        "The guests are translating the document.",
        "The guests translated the document.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b1-39",
      "Present Continuous: The driver is collecting the samples. → Past Continuous:",
      [
        "The driver was collecting the samples.",
        "The driver collects the samples.",
        "The driver is collecting the samples.",
        "The driver collected the samples.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b1-40",
      "Present Perfect: The chef has supported the project. → Present Perfect Continuous:",
      [
        "The chef has been supporting the project.",
        "The chef supports the project.",
        "The chef is supporting the project.",
        "The chef supported the project.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b1-41",
      "Future Simple: The musicians will donate the supplies. → Future Continuous:",
      [
        "The musicians will be donating the supplies.",
        "The musicians donate the supplies.",
        "The musicians are donating the supplies.",
        "The musicians donated the supplies.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-42",
      "Past Perfect: The researchers had negotiated the terms. → Past Simple:",
      [
        "The researchers negotiated the terms.",
        "The researchers negotiate the terms.",
        "The researchers are negotiating the terms.",
        "The researchers have negotiated the terms.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b1-43",
      "Present Simple: The athletes resolve the conflict. → Present Continuous:",
      [
        "The athletes are resolving the conflict.",
        "The athletes resolve the conflict.",
        "The athletes resolved the conflict.",
        "The athletes have resolved the conflict.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-44",
      "Past Simple: The board updated the software. → Present Perfect:",
      [
        "The board has updated the software.",
        "The board updates the software.",
        "The board is updating the software.",
        "The board updated the software.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b1-45",
      "Present Continuous: The clients are recording the interview. → Past Continuous:",
      [
        "The clients were recording the interview.",
        "The clients record the interview.",
        "The clients are recording the interview.",
        "The clients recorded the interview.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b1-46",
      "Present Perfect: The farmers have reserved a table. → Present Perfect Continuous:",
      [
        "The farmers have been reserving a table.",
        "The farmers reserve a table.",
        "The farmers are reserving a table.",
        "The farmers reserved a table.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b1-47",
      "Future Simple: The editors will publish the article. → Future Continuous:",
      [
        "The editors will be publishing the article.",
        "The editors publish the article.",
        "The editors are publishing the article.",
        "The editors published the article.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-48",
      "Past Perfect: The guards had combined the ingredients. → Past Simple:",
      [
        "The guards combined the ingredients.",
        "The guards combine the ingredients.",
        "The guards are combining the ingredients.",
        "The guards have combined the ingredients.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b1-49",
      "Present Simple: The interns introduce a policy. → Present Continuous:",
      [
        "The interns are introducing a policy.",
        "The interns introduce a policy.",
        "The interns introduced a policy.",
        "The interns have introduced a policy.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b1-50",
      "Past Simple: I reflected on the decision. → Present Perfect:",
      [
        "I have reflected on the decision.",
        "I reflect on the decision.",
        "I am reflecting on the decision.",
        "I reflected on the decision.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
  ],
  B2: (mc) => [
    mc(
      "tc-b2-1",
      "Present Perfect: The driver has collected the samples. → Past Simple:",
      [
        "The driver collected the samples.",
        "The driver collects the samples.",
        "The driver is collecting the samples.",
        "The driver has collected the samples.",
      ],
      0,
      {
        hint: "Belirli geçmiş an: **Past Simple**.",
      },
    ),
    mc(
      "tc-b2-2",
      "Past Continuous: The chef was supporting the project. → Past Perfect Continuous:",
      [
        "The chef had been supporting the project.",
        "The chef supports the project.",
        "The chef is supporting the project.",
        "The chef supported the project.",
      ],
      0,
      {
        hint: "Önceki süreklilik: **had been + V-ing**.",
      },
    ),
    mc(
      "tc-b2-3",
      "Present Simple: The board updates the software. → Present Continuous:",
      [
        "The board is updating the software.",
        "The board updates the software.",
        "The board updated the software.",
        "The board has updated the software.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-4",
      "Past Simple: The clients recorded the interview. → Present Perfect:",
      [
        "The clients have recorded the interview.",
        "The clients record the interview.",
        "The clients are recording the interview.",
        "The clients recorded the interview.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b2-5",
      "Present Continuous: The farmers are reserving a table. → Past Continuous:",
      [
        "The farmers were reserving a table.",
        "The farmers reserve a table.",
        "The farmers are reserving a table.",
        "The farmers reserved a table.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b2-6",
      "Present Perfect: The editors have published the article. → Present Perfect Continuous:",
      [
        "The editors have been publishing the article.",
        "The editors publish the article.",
        "The editors are publishing the article.",
        "The editors published the article.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b2-7",
      "Future Simple: The guards will combine the ingredients. → Future Continuous:",
      [
        "The guards will be combining the ingredients.",
        "The guards combine the ingredients.",
        "The guards are combining the ingredients.",
        "The guards combined the ingredients.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-8",
      "Past Perfect: The interns had introduced a policy. → Past Simple:",
      [
        "The interns introduced a policy.",
        "The interns introduce a policy.",
        "The interns are introducing a policy.",
        "The interns have introduced a policy.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b2-9",
      "Present Simple: I reflect on the decision. → Present Continuous:",
      [
        "I am reflecting on the decision.",
        "I reflect on the decision.",
        "I reflected on the decision.",
        "I have reflected on the decision.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-10",
      "Past Simple: You finished the assignment. → Present Perfect:",
      [
        "You have finished the assignment.",
        "You finish the assignment.",
        "You are finishing the assignment.",
        "You finished the assignment.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b2-11",
      "Present Continuous: We are analyzing the data. → Past Continuous:",
      [
        "We were analyzing the data.",
        "We analyze the data.",
        "We are analyzing the data.",
        "We analyzed the data.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b2-12",
      "Present Perfect: They have expanded the business. → Present Perfect Continuous:",
      [
        "They have been expanding the business.",
        "They expand the business.",
        "They are expanding the business.",
        "They expanded the business.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b2-13",
      "Future Simple: He will measure the temperature. → Future Continuous:",
      [
        "Omer will be measuring the temperature.",
        "Omer measures the temperature.",
        "Omer is measuring the temperature.",
        "Omer measured the temperature.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-14",
      "Past Perfect: She had observed the experiment. → Past Simple:",
      [
        "She observed the experiment.",
        "She observes the experiment.",
        "She is observing the experiment.",
        "She has observed the experiment.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b2-15",
      "Present Simple: The engineer handles the complaint. → Present Continuous:",
      [
        "The engineer is handling the complaint.",
        "The engineer handles the complaint.",
        "The engineer handled the complaint.",
        "The engineer has handled the complaint.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-16",
      "Past Simple: The nurses rebuilt the bridge. → Present Perfect:",
      [
        "The nurses have rebuilt the bridge.",
        "The nurses rebuild the bridge.",
        "The nurses are rebuilding the bridge.",
        "The nurses rebuilt the bridge.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b2-17",
      "Present Continuous: Our team are designing a new logo. → Past Continuous:",
      [
        "Our team were designing a new logo.",
        "Our team design a new logo.",
        "Our team are designing a new logo.",
        "Our team designed a new logo.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b2-18",
      "Present Perfect: My cousin has explained the rules. → Present Perfect Continuous:",
      [
        "My cousin has been explaining the rules.",
        "My cousin explains the rules.",
        "My cousin is explaining the rules.",
        "My cousin explained the rules.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b2-19",
      "Future Simple: The volunteers will compare the results. → Future Continuous:",
      [
        "The volunteers will be comparing the results.",
        "The volunteers compare the results.",
        "The volunteers are comparing the results.",
        "The volunteers compared the results.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-20",
      "Past Perfect: The director had discovered a solution. → Past Simple:",
      [
        "The director discovered a solution.",
        "The director discovers a solution.",
        "The director is discovering a solution.",
        "The director has discovered a solution.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b2-21",
      "Present Simple: Two students train new staff. → Present Continuous:",
      [
        "Two students are training new staff.",
        "Two students train new staff.",
        "Two students trained new staff.",
        "Two students have trained new staff.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-22",
      "Past Simple: The guests encouraged the team. → Present Perfect:",
      [
        "The guests have encouraged the team.",
        "The guests encourage the team.",
        "The guests are encouraging the team.",
        "The guests encouraged the team.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b2-23",
      "Present Continuous: The driver is operating the machine. → Past Continuous:",
      [
        "The driver was operating the machine.",
        "The driver operates the machine.",
        "The driver is operating the machine.",
        "The driver operated the machine.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b2-24",
      "Present Perfect: The chef has respected the deadline. → Present Perfect Continuous:",
      [
        "The chef has been respecting the deadline.",
        "The chef respects the deadline.",
        "The chef is respecting the deadline.",
        "The chef respected the deadline.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b2-25",
      "Future Simple: The musicians will deliver the package. → Future Continuous:",
      [
        "The musicians will be delivering the package.",
        "The musicians deliver the package.",
        "The musicians are delivering the package.",
        "The musicians delivered the package.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-26",
      "Past Perfect: The researchers had restored the painting. → Past Simple:",
      [
        "The researchers restored the painting.",
        "The researchers restore the painting.",
        "The researchers are restoring the painting.",
        "The researchers have restored the painting.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b2-27",
      "Present Simple: The athletes install the equipment. → Present Continuous:",
      [
        "The athletes are installing the equipment.",
        "The athletes install the equipment.",
        "The athletes installed the equipment.",
        "The athletes have installed the equipment.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-28",
      "Past Simple: The board selected a candidate. → Present Perfect:",
      [
        "The board has selected a candidate.",
        "The board selects a candidate.",
        "The board is selecting a candidate.",
        "The board selected a candidate.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b2-29",
      "Present Continuous: The clients are correcting the errors. → Past Continuous:",
      [
        "The clients were correcting the errors.",
        "The clients correct the errors.",
        "The clients are correcting the errors.",
        "The clients corrected the errors.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b2-30",
      "Present Perfect: The farmers have maintained the system. → Present Perfect Continuous:",
      [
        "The farmers have been maintaining the system.",
        "The farmers maintain the system.",
        "The farmers are maintaining the system.",
        "The farmers maintained the system.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b2-31",
      "Future Simple: The editors will reject the offer. → Future Continuous:",
      [
        "The editors will be rejecting the offer.",
        "The editors reject the offer.",
        "The editors are rejecting the offer.",
        "The editors rejected the offer.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-32",
      "Past Perfect: The guards had reviewed the contract. → Past Simple:",
      [
        "The guards reviewed the contract.",
        "The guards review the contract.",
        "The guards are reviewing the contract.",
        "The guards have reviewed the contract.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b2-33",
      "Present Simple: The interns approve the proposal. → Present Continuous:",
      [
        "The interns are approving the proposal.",
        "The interns approve the proposal.",
        "The interns approved the proposal.",
        "The interns have approved the proposal.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-34",
      "Past Simple: I confirmed the booking. → Present Perfect:",
      [
        "I have confirmed the booking.",
        "I confirm the booking.",
        "I am confirming the booking.",
        "I confirmed the booking.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b2-35",
      "Present Continuous: You are predicting the outcome. → Past Continuous:",
      [
        "You were predicting the outcome.",
        "You predict the outcome.",
        "You are predicting the outcome.",
        "You predicted the outcome.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b2-36",
      "Present Perfect: We have adapted the plan. → Present Perfect Continuous:",
      [
        "We have been adapting the plan.",
        "We adapt the plan.",
        "We are adapting the plan.",
        "We adapted the plan.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b2-37",
      "Future Simple: They will improve the design. → Future Continuous:",
      [
        "They will be improving the design.",
        "They improve the design.",
        "They are improving the design.",
        "They improved the design.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-38",
      "Past Perfect: He had recovered from the injury. → Past Simple:",
      [
        "Omer recovered from the injury.",
        "Omer recovers from the injury.",
        "Omer is recovering from the injury.",
        "Omer has recovered from the injury.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b2-39",
      "Present Simple: She monitors the network. → Present Continuous:",
      [
        "She is monitoring the network.",
        "She monitors the network.",
        "She monitored the network.",
        "She has monitored the network.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-40",
      "Past Simple: The engineer prepared the presentation. → Present Perfect:",
      [
        "The engineer has prepared the presentation.",
        "The engineer prepares the presentation.",
        "The engineer is preparing the presentation.",
        "The engineer prepared the presentation.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b2-41",
      "Present Continuous: The nurses are reducing the costs. → Past Continuous:",
      [
        "The nurses were reducing the costs.",
        "The nurses reduce the costs.",
        "The nurses are reducing the costs.",
        "The nurses reduced the costs.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b2-42",
      "Present Perfect: Our team have discussed the budget. → Present Perfect Continuous:",
      [
        "Our team have been discussing the budget.",
        "Our team discuss the budget.",
        "Our team are discussing the budget.",
        "Our team discussed the budget.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b2-43",
      "Future Simple: My cousin will verify the details. → Future Continuous:",
      [
        "My cousin will be verifying the details.",
        "My cousin verifies the details.",
        "My cousin is verifying the details.",
        "My cousin verified the details.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-44",
      "Past Perfect: The volunteers had evaluated the performance. → Past Simple:",
      [
        "The volunteers evaluated the performance.",
        "The volunteers evaluate the performance.",
        "The volunteers are evaluating the performance.",
        "The volunteers have evaluated the performance.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-b2-45",
      "Present Simple: The director protects the environment. → Present Continuous:",
      [
        "The director is protecting the environment.",
        "The director protects the environment.",
        "The director protected the environment.",
        "The director has protected the environment.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-46",
      "Past Simple: Two students replaced the filter. → Present Perfect:",
      [
        "Two students have replaced the filter.",
        "Two students replace the filter.",
        "Two students are replacing the filter.",
        "Two students replaced the filter.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-b2-47",
      "Present Continuous: The guests are organizing the event. → Past Continuous:",
      [
        "The guests were organizing the event.",
        "The guests organize the event.",
        "The guests are organizing the event.",
        "The guests organized the event.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-b2-48",
      "Present Perfect: The driver has translated the document. → Present Perfect Continuous:",
      [
        "The driver has been translating the document.",
        "The driver translates the document.",
        "The driver is translating the document.",
        "The driver translated the document.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-b2-49",
      "Future Simple: The chef will collect the samples. → Future Continuous:",
      [
        "The chef will be collecting the samples.",
        "The chef collects the samples.",
        "The chef is collecting the samples.",
        "The chef collected the samples.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-b2-50",
      "Past Perfect: The musicians had supported the project. → Past Simple:",
      [
        "The musicians supported the project.",
        "The musicians support the project.",
        "The musicians are supporting the project.",
        "The musicians have supported the project.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
  ],
  C1: (mc) => [
    mc(
      "tc-c1-1",
      "Past Perfect: We had adapted the plan. → Past Simple:",
      [
        "We adapted the plan.",
        "We adapt the plan.",
        "We are adapting the plan.",
        "We have adapted the plan.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c1-2",
      "Present Simple: They improve the design. → Present Continuous:",
      [
        "They are improving the design.",
        "They improve the design.",
        "They improved the design.",
        "They have improved the design.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-3",
      "Past Simple: He recovered from the injury. → Present Perfect:",
      [
        "Omer has recovered from the injury.",
        "Omer recovers from the injury.",
        "Omer is recovering from the injury.",
        "Omer recovered from the injury.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c1-4",
      "Present Continuous: She is monitoring the network. → Past Continuous:",
      [
        "She was monitoring the network.",
        "She monitors the network.",
        "She is monitoring the network.",
        "She monitored the network.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c1-5",
      "Present Perfect: The engineer has prepared the presentation. → Present Perfect Continuous:",
      [
        "The engineer has been preparing the presentation.",
        "The engineer prepares the presentation.",
        "The engineer is preparing the presentation.",
        "The engineer prepared the presentation.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c1-6",
      "Future Simple: The nurses will reduce the costs. → Future Continuous:",
      [
        "The nurses will be reducing the costs.",
        "The nurses reduce the costs.",
        "The nurses are reducing the costs.",
        "The nurses reduced the costs.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-7",
      "Past Perfect: Our team had discussed the budget. → Past Simple:",
      [
        "Our team discussed the budget.",
        "Our team discuss the budget.",
        "Our team are discussing the budget.",
        "Our team have discussed the budget.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c1-8",
      "Present Simple: My cousin verifies the details. → Present Continuous:",
      [
        "My cousin is verifying the details.",
        "My cousin verifies the details.",
        "My cousin verified the details.",
        "My cousin has verified the details.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-9",
      "Past Simple: The volunteers evaluated the performance. → Present Perfect:",
      [
        "The volunteers have evaluated the performance.",
        "The volunteers evaluate the performance.",
        "The volunteers are evaluating the performance.",
        "The volunteers evaluated the performance.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c1-10",
      "Present Continuous: The director is protecting the environment. → Past Continuous:",
      [
        "The director was protecting the environment.",
        "The director protects the environment.",
        "The director is protecting the environment.",
        "The director protected the environment.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c1-11",
      "Present Perfect: Two students have replaced the filter. → Present Perfect Continuous:",
      [
        "Two students have been replacing the filter.",
        "Two students replace the filter.",
        "Two students are replacing the filter.",
        "Two students replaced the filter.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c1-12",
      "Future Simple: The guests will organize the event. → Future Continuous:",
      [
        "The guests will be organizing the event.",
        "The guests organize the event.",
        "The guests are organizing the event.",
        "The guests organized the event.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-13",
      "Past Perfect: The driver had translated the document. → Past Simple:",
      [
        "The driver translated the document.",
        "The driver translates the document.",
        "The driver is translating the document.",
        "The driver has translated the document.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c1-14",
      "Present Simple: The chef collects the samples. → Present Continuous:",
      [
        "The chef is collecting the samples.",
        "The chef collects the samples.",
        "The chef collected the samples.",
        "The chef has collected the samples.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-15",
      "Past Simple: The musicians supported the project. → Present Perfect:",
      [
        "The musicians have supported the project.",
        "The musicians support the project.",
        "The musicians are supporting the project.",
        "The musicians supported the project.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c1-16",
      "Present Continuous: The researchers are donating the supplies. → Past Continuous:",
      [
        "The researchers were donating the supplies.",
        "The researchers donate the supplies.",
        "The researchers are donating the supplies.",
        "The researchers donated the supplies.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c1-17",
      "Present Perfect: The athletes have negotiated the terms. → Present Perfect Continuous:",
      [
        "The athletes have been negotiating the terms.",
        "The athletes negotiate the terms.",
        "The athletes are negotiating the terms.",
        "The athletes negotiated the terms.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c1-18",
      "Future Simple: The board will resolve the conflict. → Future Continuous:",
      [
        "The board will be resolving the conflict.",
        "The board resolves the conflict.",
        "The board is resolving the conflict.",
        "The board resolved the conflict.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-19",
      "Past Perfect: The clients had updated the software. → Past Simple:",
      [
        "The clients updated the software.",
        "The clients update the software.",
        "The clients are updating the software.",
        "The clients have updated the software.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c1-20",
      "Present Simple: The farmers record the interview. → Present Continuous:",
      [
        "The farmers are recording the interview.",
        "The farmers record the interview.",
        "The farmers recorded the interview.",
        "The farmers have recorded the interview.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-21",
      "Past Simple: The editors reserved a table. → Present Perfect:",
      [
        "The editors have reserved a table.",
        "The editors reserve a table.",
        "The editors are reserving a table.",
        "The editors reserved a table.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c1-22",
      "Present Continuous: The guards are publishing the article. → Past Continuous:",
      [
        "The guards were publishing the article.",
        "The guards publish the article.",
        "The guards are publishing the article.",
        "The guards published the article.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c1-23",
      "Present Perfect: The interns have combined the ingredients. → Present Perfect Continuous:",
      [
        "The interns have been combining the ingredients.",
        "The interns combine the ingredients.",
        "The interns are combining the ingredients.",
        "The interns combined the ingredients.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c1-24",
      "Future Simple: I will introduce a policy. → Future Continuous:",
      [
        "I will be introducing a policy.",
        "I introduce a policy.",
        "I am introducing a policy.",
        "I introduced a policy.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-25",
      "Past Perfect: You had reflected on the decision. → Past Simple:",
      [
        "You reflected on the decision.",
        "You reflect on the decision.",
        "You are reflecting on the decision.",
        "You have reflected on the decision.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c1-26",
      "Present Simple: We finish the assignment. → Present Continuous:",
      [
        "We are finishing the assignment.",
        "We finish the assignment.",
        "We finished the assignment.",
        "We have finished the assignment.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-27",
      "Past Simple: They analyzed the data. → Present Perfect:",
      [
        "They have analyzed the data.",
        "They analyze the data.",
        "They are analyzing the data.",
        "They analyzed the data.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c1-28",
      "Present Continuous: He is expanding the business. → Past Continuous:",
      [
        "Omer was expanding the business.",
        "Omer expands the business.",
        "Omer is expanding the business.",
        "Omer expanded the business.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c1-29",
      "Present Perfect: She has measured the temperature. → Present Perfect Continuous:",
      [
        "She has been measuring the temperature.",
        "She measures the temperature.",
        "She is measuring the temperature.",
        "She measured the temperature.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c1-30",
      "Future Simple: The engineer will observe the experiment. → Future Continuous:",
      [
        "The engineer will be observing the experiment.",
        "The engineer observes the experiment.",
        "The engineer is observing the experiment.",
        "The engineer observed the experiment.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-31",
      "Past Perfect: The nurses had handled the complaint. → Past Simple:",
      [
        "The nurses handled the complaint.",
        "The nurses handle the complaint.",
        "The nurses are handling the complaint.",
        "The nurses have handled the complaint.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c1-32",
      "Present Simple: Our team rebuild the bridge. → Present Continuous:",
      [
        "Our team are rebuilding the bridge.",
        "Our team rebuild the bridge.",
        "Our team rebuilt the bridge.",
        "Our team have rebuilt the bridge.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-33",
      "Past Simple: My cousin designed a new logo. → Present Perfect:",
      [
        "My cousin has designed a new logo.",
        "My cousin designs a new logo.",
        "My cousin is designing a new logo.",
        "My cousin designed a new logo.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c1-34",
      "Present Continuous: The volunteers are explaining the rules. → Past Continuous:",
      [
        "The volunteers were explaining the rules.",
        "The volunteers explain the rules.",
        "The volunteers are explaining the rules.",
        "The volunteers explained the rules.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c1-35",
      "Present Perfect: The director has compared the results. → Present Perfect Continuous:",
      [
        "The director has been comparing the results.",
        "The director compares the results.",
        "The director is comparing the results.",
        "The director compared the results.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c1-36",
      "Future Simple: Two students will discover a solution. → Future Continuous:",
      [
        "Two students will be discovering a solution.",
        "Two students discover a solution.",
        "Two students are discovering a solution.",
        "Two students discovered a solution.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-37",
      "Past Perfect: The guests had trained new staff. → Past Simple:",
      [
        "The guests trained new staff.",
        "The guests train new staff.",
        "The guests are training new staff.",
        "The guests have trained new staff.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c1-38",
      "Present Simple: The driver encourages the team. → Present Continuous:",
      [
        "The driver is encouraging the team.",
        "The driver encourages the team.",
        "The driver encouraged the team.",
        "The driver has encouraged the team.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-39",
      "Past Simple: The chef operated the machine. → Present Perfect:",
      [
        "The chef has operated the machine.",
        "The chef operates the machine.",
        "The chef is operating the machine.",
        "The chef operated the machine.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c1-40",
      "Present Continuous: The musicians are respecting the deadline. → Past Continuous:",
      [
        "The musicians were respecting the deadline.",
        "The musicians respect the deadline.",
        "The musicians are respecting the deadline.",
        "The musicians respected the deadline.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c1-41",
      "Present Perfect: The researchers have delivered the package. → Present Perfect Continuous:",
      [
        "The researchers have been delivering the package.",
        "The researchers deliver the package.",
        "The researchers are delivering the package.",
        "The researchers delivered the package.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c1-42",
      "Future Simple: The athletes will restore the painting. → Future Continuous:",
      [
        "The athletes will be restoring the painting.",
        "The athletes restore the painting.",
        "The athletes are restoring the painting.",
        "The athletes restored the painting.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-43",
      "Past Perfect: The board had installed the equipment. → Past Simple:",
      [
        "The board installed the equipment.",
        "The board installs the equipment.",
        "The board is installing the equipment.",
        "The board has installed the equipment.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c1-44",
      "Present Simple: The clients select a candidate. → Present Continuous:",
      [
        "The clients are selecting a candidate.",
        "The clients select a candidate.",
        "The clients selected a candidate.",
        "The clients have selected a candidate.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-45",
      "Past Simple: The farmers corrected the errors. → Present Perfect:",
      [
        "The farmers have corrected the errors.",
        "The farmers correct the errors.",
        "The farmers are correcting the errors.",
        "The farmers corrected the errors.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c1-46",
      "Present Continuous: The editors are maintaining the system. → Past Continuous:",
      [
        "The editors were maintaining the system.",
        "The editors maintain the system.",
        "The editors are maintaining the system.",
        "The editors maintained the system.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c1-47",
      "Present Perfect: The guards have rejected the offer. → Present Perfect Continuous:",
      [
        "The guards have been rejecting the offer.",
        "The guards reject the offer.",
        "The guards are rejecting the offer.",
        "The guards rejected the offer.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c1-48",
      "Future Simple: The interns will review the contract. → Future Continuous:",
      [
        "The interns will be reviewing the contract.",
        "The interns review the contract.",
        "The interns are reviewing the contract.",
        "The interns reviewed the contract.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c1-49",
      "Past Perfect: I had approved the proposal. → Past Simple:",
      [
        "I approved the proposal.",
        "I approve the proposal.",
        "I am approving the proposal.",
        "I have approved the proposal.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c1-50",
      "Present Simple: You confirm the booking. → Present Continuous:",
      [
        "You are confirming the booking.",
        "You confirm the booking.",
        "You confirmed the booking.",
        "You have confirmed the booking.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
  ],
  C2: (mc) => [
    mc(
      "tc-c2-1",
      "Present Perfect: The athletes have restored the painting. → Present Perfect Continuous:",
      [
        "The athletes have been restoring the painting.",
        "The athletes restore the painting.",
        "The athletes are restoring the painting.",
        "The athletes restored the painting.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c2-2",
      "Future Simple: The board will install the equipment. → Future Continuous:",
      [
        "The board will be installing the equipment.",
        "The board installs the equipment.",
        "The board is installing the equipment.",
        "The board installed the equipment.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-3",
      "Past Perfect: The clients had selected a candidate. → Past Simple:",
      [
        "The clients selected a candidate.",
        "The clients select a candidate.",
        "The clients are selecting a candidate.",
        "The clients have selected a candidate.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c2-4",
      "Present Simple: The farmers correct the errors. → Present Continuous:",
      [
        "The farmers are correcting the errors.",
        "The farmers correct the errors.",
        "The farmers corrected the errors.",
        "The farmers have corrected the errors.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-5",
      "Past Simple: The editors maintained the system. → Present Perfect:",
      [
        "The editors have maintained the system.",
        "The editors maintain the system.",
        "The editors are maintaining the system.",
        "The editors maintained the system.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c2-6",
      "Present Continuous: The guards are rejecting the offer. → Past Continuous:",
      [
        "The guards were rejecting the offer.",
        "The guards reject the offer.",
        "The guards are rejecting the offer.",
        "The guards rejected the offer.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c2-7",
      "Present Perfect: The interns have reviewed the contract. → Present Perfect Continuous:",
      [
        "The interns have been reviewing the contract.",
        "The interns review the contract.",
        "The interns are reviewing the contract.",
        "The interns reviewed the contract.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c2-8",
      "Future Simple: I will approve the proposal. → Future Continuous:",
      [
        "I will be approving the proposal.",
        "I approve the proposal.",
        "I am approving the proposal.",
        "I approved the proposal.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-9",
      "Past Perfect: You had confirmed the booking. → Past Simple:",
      [
        "You confirmed the booking.",
        "You confirm the booking.",
        "You are confirming the booking.",
        "You have confirmed the booking.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c2-10",
      "Present Simple: We predict the outcome. → Present Continuous:",
      [
        "We are predicting the outcome.",
        "We predict the outcome.",
        "We predicted the outcome.",
        "We have predicted the outcome.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-11",
      "Past Simple: They adapted the plan. → Present Perfect:",
      [
        "They have adapted the plan.",
        "They adapt the plan.",
        "They are adapting the plan.",
        "They adapted the plan.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c2-12",
      "Present Continuous: He is improving the design. → Past Continuous:",
      [
        "Omer was improving the design.",
        "Omer improves the design.",
        "Omer is improving the design.",
        "Omer improved the design.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c2-13",
      "Present Perfect: She has recovered from the injury. → Present Perfect Continuous:",
      [
        "She has been recovering from the injury.",
        "She recovers from the injury.",
        "She is recovering from the injury.",
        "She recovered from the injury.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c2-14",
      "Future Simple: The engineer will monitor the network. → Future Continuous:",
      [
        "The engineer will be monitoring the network.",
        "The engineer monitors the network.",
        "The engineer is monitoring the network.",
        "The engineer monitored the network.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-15",
      "Past Perfect: The nurses had prepared the presentation. → Past Simple:",
      [
        "The nurses prepared the presentation.",
        "The nurses prepare the presentation.",
        "The nurses are preparing the presentation.",
        "The nurses have prepared the presentation.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c2-16",
      "Present Simple: Our team reduce the costs. → Present Continuous:",
      [
        "Our team are reducing the costs.",
        "Our team reduce the costs.",
        "Our team reduced the costs.",
        "Our team have reduced the costs.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-17",
      "Past Simple: My cousin discussed the budget. → Present Perfect:",
      [
        "My cousin has discussed the budget.",
        "My cousin discusses the budget.",
        "My cousin is discussing the budget.",
        "My cousin discussed the budget.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c2-18",
      "Present Continuous: The volunteers are verifying the details. → Past Continuous:",
      [
        "The volunteers were verifying the details.",
        "The volunteers verify the details.",
        "The volunteers are verifying the details.",
        "The volunteers verified the details.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c2-19",
      "Present Perfect: The director has evaluated the performance. → Present Perfect Continuous:",
      [
        "The director has been evaluating the performance.",
        "The director evaluates the performance.",
        "The director is evaluating the performance.",
        "The director evaluated the performance.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c2-20",
      "Future Simple: Two students will protect the environment. → Future Continuous:",
      [
        "Two students will be protecting the environment.",
        "Two students protect the environment.",
        "Two students are protecting the environment.",
        "Two students protected the environment.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-21",
      "Past Perfect: The guests had replaced the filter. → Past Simple:",
      [
        "The guests replaced the filter.",
        "The guests replace the filter.",
        "The guests are replacing the filter.",
        "The guests have replaced the filter.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c2-22",
      "Present Simple: The driver organizes the event. → Present Continuous:",
      [
        "The driver is organizing the event.",
        "The driver organizes the event.",
        "The driver organized the event.",
        "The driver has organized the event.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-23",
      "Past Simple: The chef translated the document. → Present Perfect:",
      [
        "The chef has translated the document.",
        "The chef translates the document.",
        "The chef is translating the document.",
        "The chef translated the document.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c2-24",
      "Present Continuous: The musicians are collecting the samples. → Past Continuous:",
      [
        "The musicians were collecting the samples.",
        "The musicians collect the samples.",
        "The musicians are collecting the samples.",
        "The musicians collected the samples.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c2-25",
      "Present Perfect: The researchers have supported the project. → Present Perfect Continuous:",
      [
        "The researchers have been supporting the project.",
        "The researchers support the project.",
        "The researchers are supporting the project.",
        "The researchers supported the project.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c2-26",
      "Future Simple: The athletes will donate the supplies. → Future Continuous:",
      [
        "The athletes will be donating the supplies.",
        "The athletes donate the supplies.",
        "The athletes are donating the supplies.",
        "The athletes donated the supplies.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-27",
      "Past Perfect: The board had negotiated the terms. → Past Simple:",
      [
        "The board negotiated the terms.",
        "The board negotiates the terms.",
        "The board is negotiating the terms.",
        "The board has negotiated the terms.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c2-28",
      "Present Simple: The clients resolve the conflict. → Present Continuous:",
      [
        "The clients are resolving the conflict.",
        "The clients resolve the conflict.",
        "The clients resolved the conflict.",
        "The clients have resolved the conflict.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-29",
      "Past Simple: The farmers updated the software. → Present Perfect:",
      [
        "The farmers have updated the software.",
        "The farmers update the software.",
        "The farmers are updating the software.",
        "The farmers updated the software.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c2-30",
      "Present Continuous: The editors are recording the interview. → Past Continuous:",
      [
        "The editors were recording the interview.",
        "The editors record the interview.",
        "The editors are recording the interview.",
        "The editors recorded the interview.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c2-31",
      "Present Perfect: The guards have reserved a table. → Present Perfect Continuous:",
      [
        "The guards have been reserving a table.",
        "The guards reserve a table.",
        "The guards are reserving a table.",
        "The guards reserved a table.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c2-32",
      "Future Simple: The interns will publish the article. → Future Continuous:",
      [
        "The interns will be publishing the article.",
        "The interns publish the article.",
        "The interns are publishing the article.",
        "The interns published the article.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-33",
      "Past Perfect: I had combined the ingredients. → Past Simple:",
      [
        "I combined the ingredients.",
        "I combine the ingredients.",
        "I am combining the ingredients.",
        "I have combined the ingredients.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c2-34",
      "Present Simple: You introduce a policy. → Present Continuous:",
      [
        "You are introducing a policy.",
        "You introduce a policy.",
        "You introduced a policy.",
        "You have introduced a policy.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-35",
      "Past Simple: We reflected on the decision. → Present Perfect:",
      [
        "We have reflected on the decision.",
        "We reflect on the decision.",
        "We are reflecting on the decision.",
        "We reflected on the decision.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c2-36",
      "Present Continuous: They are finishing the assignment. → Past Continuous:",
      [
        "They were finishing the assignment.",
        "They finish the assignment.",
        "They are finishing the assignment.",
        "They finished the assignment.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c2-37",
      "Present Perfect: He has analyzed the data. → Present Perfect Continuous:",
      [
        "Omer has been analyzing the data.",
        "Omer analyzes the data.",
        "Omer is analyzing the data.",
        "Omer analyzed the data.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c2-38",
      "Future Simple: She will expand the business. → Future Continuous:",
      [
        "She will be expanding the business.",
        "She expands the business.",
        "She is expanding the business.",
        "She expanded the business.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-39",
      "Past Perfect: The engineer had measured the temperature. → Past Simple:",
      [
        "The engineer measured the temperature.",
        "The engineer measures the temperature.",
        "The engineer is measuring the temperature.",
        "The engineer has measured the temperature.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c2-40",
      "Present Simple: The nurses observe the experiment. → Present Continuous:",
      [
        "The nurses are observing the experiment.",
        "The nurses observe the experiment.",
        "The nurses observed the experiment.",
        "The nurses have observed the experiment.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-41",
      "Past Simple: Our team handled the complaint. → Present Perfect:",
      [
        "Our team have handled the complaint.",
        "Our team handle the complaint.",
        "Our team are handling the complaint.",
        "Our team handled the complaint.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c2-42",
      "Present Continuous: My cousin is rebuilding the bridge. → Past Continuous:",
      [
        "My cousin was rebuilding the bridge.",
        "My cousin rebuilds the bridge.",
        "My cousin is rebuilding the bridge.",
        "My cousin rebuilt the bridge.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c2-43",
      "Present Perfect: The volunteers have designed a new logo. → Present Perfect Continuous:",
      [
        "The volunteers have been designing a new logo.",
        "The volunteers design a new logo.",
        "The volunteers are designing a new logo.",
        "The volunteers designed a new logo.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c2-44",
      "Future Simple: The director will explain the rules. → Future Continuous:",
      [
        "The director will be explaining the rules.",
        "The director explains the rules.",
        "The director is explaining the rules.",
        "The director explained the rules.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-45",
      "Past Perfect: Two students had compared the results. → Past Simple:",
      [
        "Two students compared the results.",
        "Two students compare the results.",
        "Two students are comparing the results.",
        "Two students have compared the results.",
      ],
      0,
      {
        hint: "Basit geçmiş anlatım: **Past Simple**.",
      },
    ),
    mc(
      "tc-c2-46",
      "Present Simple: The guests discover a solution. → Present Continuous:",
      [
        "The guests are discovering a solution.",
        "The guests discover a solution.",
        "The guests discovered a solution.",
        "The guests have discovered a solution.",
      ],
      0,
      {
        hint: "Şu anki süreç: **be + V-ing**.",
      },
    ),
    mc(
      "tc-c2-47",
      "Past Simple: The driver trained new staff. → Present Perfect:",
      [
        "The driver has trained new staff.",
        "The driver trains new staff.",
        "The driver is training new staff.",
        "The driver trained new staff.",
      ],
      0,
      {
        hint: "Deneyim/sonuç: **have/has + V3**.",
      },
    ),
    mc(
      "tc-c2-48",
      "Present Continuous: The chef is encouraging the team. → Past Continuous:",
      [
        "The chef was encouraging the team.",
        "The chef encourages the team.",
        "The chef is encouraging the team.",
        "The chef encouraged the team.",
      ],
      0,
      {
        hint: "Geçmişte devam eden: **was/were + V-ing**.",
      },
    ),
    mc(
      "tc-c2-49",
      "Present Perfect: The musicians have operated the machine. → Present Perfect Continuous:",
      [
        "The musicians have been operating the machine.",
        "The musicians operate the machine.",
        "The musicians are operating the machine.",
        "The musicians operated the machine.",
      ],
      0,
      {
        hint: "Süreklilik: **have/has been + V-ing**.",
      },
    ),
    mc(
      "tc-c2-50",
      "Future Simple: The researchers will respect the deadline. → Future Continuous:",
      [
        "The researchers will be respecting the deadline.",
        "The researchers respect the deadline.",
        "The researchers are respecting the deadline.",
        "The researchers respected the deadline.",
      ],
      0,
      {
        hint: "Gelecekte süren: **will be + V-ing**.",
      },
    ),
  ],
});
