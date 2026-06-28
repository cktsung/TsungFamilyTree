const FAMILY_DATA = [
  {
    "id": "m1",
    "name": "欉",
    "gender": "male",
    "generation": 1,
    "birth": null,
    "death": null,
    "spouses": [],
    "children": [
      "m2"
    ],
    "bio": "第一世祖先（欉公）。",
    "parents": []
  },
  {
    "id": "m2",
    "name": "欉合龍",
    "gender": "male",
    "generation": 2,
    "parents": [
      "m1"
    ],
    "spouses": [],
    "children": [
      "m3",
      "m4",
      "m5"
    ],
    "bio": "第二世祖先。"
  },
  {
    "id": "m3",
    "name": "欉明生",
    "gender": "male",
    "generation": 3,
    "parents": [
      "m2"
    ],
    "spouses": [],
    "children": [
      "m6",
      "m7"
    ],
    "bio": "第三世祖先。"
  },
  {
    "id": "m4",
    "name": "欉發生",
    "gender": "male",
    "generation": 3,
    "parents": [
      "m2"
    ],
    "spouses": [],
    "children": [],
    "bio": "第三世祖先。"
  },
  {
    "id": "m5",
    "name": "欉秉政",
    "gender": "male",
    "generation": 3,
    "parents": [
      "m2"
    ],
    "spouses": [],
    "children": [],
    "bio": "第三世祖先。"
  },
  {
    "id": "m6",
    "name": "欉林秀",
    "gender": "male",
    "generation": 4,
    "parents": [
      "m3"
    ],
    "spouses": [],
    "children": [
      "m8",
      "m9",
      "m10",
      "m11"
    ],
    "bio": "第四世祖先。"
  },
  {
    "id": "m7",
    "name": "欉進元",
    "gender": "male",
    "generation": 4,
    "parents": [
      "m3"
    ],
    "spouses": [],
    "children": [
      "m401",
      "m512"
    ],
    "bio": "第四世祖先。"
  },
  {
    "id": "m8",
    "name": "欉永福",
    "gender": "male",
    "generation": 5,
    "parents": [
      "m6"
    ],
    "spouses": [],
    "children": [
      "m12",
      "m13",
      "m14"
    ],
    "bio": "第五世祖先。"
  },
  {
    "id": "m9",
    "name": "欉永才",
    "gender": "male",
    "generation": 5,
    "parents": [
      "m6"
    ],
    "spouses": [],
    "children": [
      "m201",
      "m202",
      "m203",
      "m204"
    ],
    "bio": "第五世祖先。"
  },
  {
    "id": "m10",
    "name": "欉國山",
    "gender": "male",
    "generation": 5,
    "parents": [
      "m6"
    ],
    "spouses": [],
    "children": [
      "m301",
      "m302"
    ],
    "bio": "第五世祖先。"
  },
  {
    "id": "m11",
    "name": "欉春風",
    "gender": "male",
    "generation": 5,
    "parents": [
      "m6"
    ],
    "spouses": [],
    "children": [
      "m348",
      "m349",
      "m350"
    ],
    "bio": "第五世祖先。"
  },
  {
    "name": "欉阿喜",
    "generation": 5,
    "gender": "male",
    "id": "m401",
    "parents": [
      "m7"
    ],
    "spouses": [],
    "children": [
      "m402",
      "m435",
      "m480",
      "m509"
    ],
    "bio": "第五世。"
  },
  {
    "name": "欉萬和",
    "generation": 5,
    "gender": "male",
    "id": "m512",
    "parents": [
      "m7"
    ],
    "spouses": [],
    "children": [
      "m513",
      "m528",
      "m535"
    ],
    "bio": "第五世。"
  },
  {
    "id": "m12",
    "name": "欉有信",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m8"
    ],
    "spouses": [],
    "children": [
      "m101",
      "m102",
      "m103",
      "m104",
      "m105"
    ],
    "bio": "第六世祖先。"
  },
  {
    "id": "m13",
    "name": "欉有來",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m8"
    ],
    "spouses": [],
    "children": [
      "m15",
      "m16_adopt",
      "m17",
      "m18"
    ],
    "bio": "第六世祖先。"
  },
  {
    "id": "m14",
    "name": "欉石寶",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m8"
    ],
    "spouses": [],
    "children": [
      "m102",
      "m16"
    ],
    "bio": "第六世祖先。收欉秋茂公為長子，收欉木村公為二子。"
  },
  {
    "id": "m201",
    "name": "欉月景",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m9"
    ],
    "spouses": [],
    "children": [
      "m205",
      "m206",
      "m207",
      "m208"
    ],
    "bio": "第六世。"
  },
  {
    "id": "m202",
    "name": "欉月順",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m9"
    ],
    "spouses": [],
    "children": [],
    "bio": "第六世。夭亡，無傳。"
  },
  {
    "id": "m203",
    "name": "欉萬結",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m9"
    ],
    "spouses": [],
    "children": [],
    "bio": "第六世。夭亡，無傳。"
  },
  {
    "id": "m204",
    "name": "欉春景",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m9"
    ],
    "spouses": [],
    "children": [],
    "bio": "第六世。夭亡，無傳。"
  },
  {
    "id": "m301",
    "name": "欉日新",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m10"
    ],
    "spouses": [],
    "children": [
      "m303",
      "m304",
      "m305",
      "m306",
      "m307"
    ],
    "bio": "第六世。"
  },
  {
    "id": "m302",
    "name": "欉松兒",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m10"
    ],
    "spouses": [],
    "children": [
      "m308",
      "m309"
    ],
    "bio": "第六世。"
  },
  {
    "id": "m348",
    "name": "欉瑞安",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m11"
    ],
    "spouses": [],
    "children": [
      "m351"
    ],
    "bio": "第六世。"
  },
  {
    "id": "m349",
    "name": "欉瑞蓉",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m11"
    ],
    "spouses": [],
    "children": [
      "m352",
      "m353"
    ],
    "bio": "第六世。"
  },
  {
    "id": "m350",
    "name": "欉瑞彬",
    "gender": "male",
    "generation": 6,
    "parents": [
      "m11"
    ],
    "spouses": [],
    "children": [
      "m354",
      "m355",
      "m356",
      "m357",
      "m358"
    ],
    "bio": "第六世。"
  },
  {
    "name": "欉吉來",
    "generation": 6,
    "gender": "male",
    "id": "m402",
    "parents": [
      "m401"
    ],
    "spouses": [],
    "children": [
      "m403",
      "m423"
    ],
    "bio": "第六世。"
  },
  {
    "name": "欉德順",
    "generation": 6,
    "gender": "male",
    "id": "m435",
    "parents": [
      "m401"
    ],
    "spouses": [],
    "children": [
      "m436",
      "m437",
      "m438",
      "m439",
      "m440",
      "m446",
      "m477"
    ],
    "bio": "第六世。"
  },
  {
    "name": "欉德興",
    "generation": 6,
    "gender": "male",
    "id": "m480",
    "parents": [
      "m401"
    ],
    "spouses": [],
    "children": [
      "m481",
      "m498"
    ],
    "bio": "第六世。"
  },
  {
    "name": "欉德旺",
    "generation": 6,
    "gender": "male",
    "id": "m509",
    "parents": [
      "m401"
    ],
    "spouses": [],
    "children": [
      "m510"
    ],
    "bio": "第六世。"
  },
  {
    "name": "欉清輝",
    "generation": 6,
    "gender": "male",
    "id": "m513",
    "parents": [
      "m512"
    ],
    "spouses": [],
    "children": [
      "m514",
      "m523",
      "m527"
    ],
    "bio": "第六世。"
  },
  {
    "name": "欉清枝",
    "generation": 6,
    "gender": "male",
    "id": "m528",
    "parents": [
      "m512"
    ],
    "spouses": [],
    "children": [
      "m529",
      "m533"
    ],
    "bio": "第六世。"
  },
  {
    "name": "欉清寅",
    "generation": 6,
    "gender": "male",
    "id": "m535",
    "parents": [
      "m512"
    ],
    "spouses": [],
    "children": [
      "m536"
    ],
    "bio": "第六世。"
  },
  {
    "id": "m15",
    "name": "欉寄生",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m13"
    ],
    "spouses": [],
    "children": [
      "m19",
      "m20",
      "m21",
      "m22"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m102",
    "name": "欉秋茂",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m14"
    ],
    "spouses": [],
    "children": [
      "m114",
      "m115",
      "m116"
    ],
    "bio": "第七世。生父為欉有信公，後出嗣給欉石寶公為嗣子。"
  },
  {
    "id": "m16_adopt",
    "name": "欉木村_出嗣給欉石寶公為嗣子",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m13"
    ],
    "spouses": [],
    "children": [
    ],
    "bio": "第七世。生父為欉有來公，後出嗣給欉石寶公為嗣子。"
  },
  {
    "id": "m16",
    "name": "欉木村",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m14"
    ],
    "spouses": [],
    "children": [
      "m126",
      "m127",
      "m128",
      "m129",
      "m130",
      "m131"
    ],
    "bio": "第七世。生父為欉有來公，後出嗣給欉石寶公為嗣子。"
  },
  {
    "id": "m17",
    "name": "欉木火",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m13"
    ],
    "spouses": [],
    "children": [
      "m23",
      "m24",
      "m25",
      "m26"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m18",
    "name": "欉木賢",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m13"
    ],
    "spouses": [],
    "children": [
      "m27",
      "m28",
      "m29",
      "m30",
      "m31",
      "m32",
      "m33",
      "m34"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m101",
    "name": "欉秋榮",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m12"
    ],
    "spouses": [],
    "children": [
      "m106",
      "m107",
      "m108",
      "m109",
      "m110",
      "m111",
      "m112",
      "m113"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m103",
    "name": "欉火艷",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m12"
    ],
    "spouses": [],
    "children": [],
    "bio": "第七世。生父為欉有信公，後出嗣給德順公為嗣子。"
  },
  {
    "id": "m104",
    "name": "欉鎮平",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m12"
    ],
    "spouses": [],
    "children": [
      "m117",
      "m118",
      "m119",
      "m120",
      "m121"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m105",
    "name": "欉鎮坤",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m12"
    ],
    "spouses": [],
    "children": [
      "m122",
      "m123",
      "m124",
      "m125"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m205",
    "name": "欉蕉雲",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m201"
    ],
    "spouses": [],
    "children": [
      "m209",
      "m210",
      "m211",
      "m212",
      "m213",
      "m214",
      "m215"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m206",
    "name": "欉種樹",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m201"
    ],
    "spouses": [],
    "children": [
      "m216",
      "m217",
      "m218",
      "m219",
      "m220",
      "m221",
      "m222",
      "m223"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m207",
    "name": "欉鳳堯",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m201"
    ],
    "spouses": [],
    "children": [
      "m224",
      "m225",
      "m226",
      "m227"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m208",
    "name": "欉鳳春",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m201"
    ],
    "spouses": [],
    "children": [
      "m228",
      "m229",
      "m230",
      "m231"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m303",
    "name": "欉漢清",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m301"
    ],
    "spouses": [],
    "children": [],
    "bio": "第七世。"
  },
  {
    "id": "m304",
    "name": "欉漢明",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m301"
    ],
    "spouses": [],
    "children": [
      "m310",
      "m311",
      "m312",
      "m313",
      "m314",
      "m315",
      "m316",
      "m317",
      "m318"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m305",
    "name": "欉正俊",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m301"
    ],
    "spouses": [],
    "children": [
      "m319",
      "m320",
      "m321"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m306",
    "name": "欉正男",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m301"
    ],
    "spouses": [],
    "children": [
      "m322",
      "m323"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m307",
    "name": "欉有麟",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m301"
    ],
    "spouses": [],
    "children": [
      "m324",
      "m325"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m308",
    "name": "欉柳枝",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m302"
    ],
    "spouses": [],
    "children": [
      "m326"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m309",
    "name": "欉能通",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m302"
    ],
    "spouses": [],
    "children": [
      "m327"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m351",
    "name": "欉名揚",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m348"
    ],
    "spouses": [],
    "children": [
      "m359",
      "m360",
      "m361",
      "m362",
      "m363"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m352",
    "name": "欉明喜",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m349"
    ],
    "spouses": [],
    "children": [
      "m372",
      "m373"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m353",
    "name": "欉明正",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m349"
    ],
    "spouses": [],
    "children": [
      "m374"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m354",
    "name": "欉明清",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m350"
    ],
    "spouses": [],
    "children": [],
    "bio": "第七世。"
  },
  {
    "id": "m355",
    "name": "欉正德",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m350"
    ],
    "spouses": [],
    "children": [
      "m375",
      "m376"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m356",
    "name": "欉清萬",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m350"
    ],
    "spouses": [],
    "children": [
      "m377",
      "m378",
      "m379"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m357",
    "name": "欉賢文",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m350"
    ],
    "spouses": [],
    "children": [
      "m380",
      "m381",
      "m382"
    ],
    "bio": "第七世。"
  },
  {
    "id": "m358",
    "name": "欉光明",
    "gender": "male",
    "generation": 7,
    "parents": [
      "m350"
    ],
    "spouses": [],
    "children": [
      "m383",
      "m384"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉修仁",
    "generation": 7,
    "gender": "male",
    "id": "m403",
    "parents": [
      "m402"
    ],
    "spouses": [],
    "children": [
      "m404",
      "m405",
      "m406",
      "m414",
      "m417",
      "m421",
      "m422"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉益義",
    "generation": 7,
    "gender": "male",
    "id": "m423",
    "parents": [
      "m402"
    ],
    "spouses": [],
    "children": [
      "m424",
      "m430"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉火艷",
    "generation": 7,
    "gender": "male",
    "id": "m436",
    "parents": [
      "m435"
    ],
    "spouses": [],
    "children": [],
    "bio": "第七世。"
  },
  {
    "name": "欉火健",
    "generation": 7,
    "gender": "male",
    "id": "m437",
    "parents": [
      "m435"
    ],
    "spouses": [],
    "children": [],
    "bio": "第七世。"
  },
  {
    "name": "欉鳳交",
    "generation": 7,
    "gender": "male",
    "id": "m438",
    "parents": [
      "m435"
    ],
    "spouses": [],
    "children": [],
    "bio": "第七世。"
  },
  {
    "name": "欉慶意",
    "generation": 7,
    "gender": "male",
    "id": "m439",
    "parents": [
      "m435"
    ],
    "spouses": [],
    "children": [],
    "bio": "第七世。"
  },
  {
    "name": "欉枝明",
    "generation": 7,
    "gender": "male",
    "id": "m440",
    "parents": [
      "m435"
    ],
    "spouses": [],
    "children": [
      "m441",
      "m445"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉慶士",
    "generation": 7,
    "gender": "male",
    "id": "m446",
    "parents": [
      "m435"
    ],
    "spouses": [],
    "children": [
      "m447",
      "m455",
      "m459",
      "m466",
      "m470",
      "m476"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉坤助",
    "generation": 7,
    "gender": "male",
    "id": "m477",
    "parents": [
      "m435"
    ],
    "spouses": [],
    "children": [
      "m478",
      "m479"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉秀棋",
    "generation": 7,
    "gender": "male",
    "id": "m481",
    "parents": [
      "m480"
    ],
    "spouses": [],
    "children": [
      "m482",
      "m488",
      "m489",
      "m492",
      "m493",
      "m497"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉秀鑄",
    "generation": 7,
    "gender": "male",
    "id": "m498",
    "parents": [
      "m480"
    ],
    "spouses": [],
    "children": [
      "m499",
      "m502",
      "m503",
      "m506"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉細美",
    "generation": 7,
    "gender": "male",
    "id": "m510",
    "parents": [
      "m509"
    ],
    "spouses": [],
    "children": [
      "m511"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉清屏",
    "generation": 7,
    "gender": "male",
    "id": "m514",
    "parents": [
      "m513"
    ],
    "spouses": [],
    "children": [
      "m515",
      "m518",
      "m519",
      "m520"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉金淵",
    "generation": 7,
    "gender": "male",
    "id": "m523",
    "parents": [
      "m513"
    ],
    "spouses": [],
    "children": [
      "m524",
      "m525",
      "m526"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉金吉",
    "generation": 7,
    "gender": "male",
    "id": "m527",
    "parents": [
      "m513"
    ],
    "spouses": [],
    "children": [],
    "bio": "第七世。"
  },
  {
    "name": "欉太祥",
    "generation": 7,
    "gender": "male",
    "id": "m529",
    "parents": [
      "m528"
    ],
    "spouses": [],
    "children": [
      "m530",
      "m531",
      "m532"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉秀珠",
    "generation": 7,
    "gender": "female",
    "id": "m533",
    "parents": [
      "m528"
    ],
    "spouses": [],
    "children": [
      "m534"
    ],
    "bio": "第七世。"
  },
  {
    "name": "欉探江",
    "generation": 7,
    "gender": "male",
    "id": "m536",
    "parents": [
      "m535"
    ],
    "spouses": [],
    "children": [],
    "bio": "第七世。"
  },
  {
    "id": "m19",
    "name": "欉瓊音",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m15"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m20",
    "name": "欉光亮",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m15"
    ],
    "spouses": [],
    "children": [
      "m35",
      "m36",
      "m37"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m21",
    "name": "欉素蓮",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m15"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m22",
    "name": "欉光明",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m15"
    ],
    "spouses": [],
    "children": [
      "m38",
      "m39",
      "m40"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m23",
    "name": "欉玉霜",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m17"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m24",
    "name": "欉慈文",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m17"
    ],
    "spouses": [],
    "children": [
      "m41",
      "m42"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m25",
    "name": "欉照恩",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m17"
    ],
    "spouses": [],
    "children": [
      "m43",
      "m44",
      "m45"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m26",
    "name": "欉照慶",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m17"
    ],
    "spouses": [],
    "children": [
      "m46",
      "m47"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m27",
    "name": "欉志清",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m18"
    ],
    "spouses": [],
    "children": [
      "m48",
      "m49",
      "m50"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m28",
    "name": "欉聰麟",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m18"
    ],
    "spouses": [],
    "children": [
      "m51",
      "m52",
      "m53",
      "m54"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m29",
    "name": "欉俊誠",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m18"
    ],
    "spouses": [],
    "children": [
      "m55",
      "m56"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m30",
    "name": "欉瓊花",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m18"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m31",
    "name": "欉俊隆",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m18"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m32",
    "name": "欉演智",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m18"
    ],
    "spouses": [],
    "children": [
      "m57",
      "m58"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m33",
    "name": "欉麗美",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m18"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m34",
    "name": "欉滿娘",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m18"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m106",
    "name": "欉耀璋",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m101"
    ],
    "spouses": [],
    "children": [
      "m132",
      "m133",
      "m134"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m107",
    "name": "欉翠娥",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m101"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m108",
    "name": "欉玉淵",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m101"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m109",
    "name": "欉阿貞",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m101"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m110",
    "name": "欉明祥",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m101"
    ],
    "spouses": [],
    "children": [
      "m135",
      "m136",
      "m137"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m111",
    "name": "欉玉梅",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m101"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m112",
    "name": "欉明讚",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m101"
    ],
    "spouses": [],
    "children": [
      "m138",
      "m139",
      "m140"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m113",
    "name": "欉玉愛",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m101"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m114",
    "name": "欉耀漢",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m102"
    ],
    "spouses": [],
    "children": [
      "m141",
      "m142",
      "m143"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m115",
    "name": "欉阿蕊",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m102"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m116",
    "name": "欉國雄",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m102"
    ],
    "spouses": [],
    "children": [
      "m144",
      "m145",
      "m146"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m117",
    "name": "欉耀源",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m104"
    ],
    "spouses": [],
    "children": [
      "m147",
      "m148",
      "m149"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m118",
    "name": "欉頓清",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m104"
    ],
    "spouses": [],
    "children": [
      "m150",
      "m151"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m119",
    "name": "欉正三",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m104"
    ],
    "spouses": [],
    "children": [
      "m152",
      "m153",
      "m154"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m120",
    "name": "欉元昌",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m104"
    ],
    "spouses": [],
    "children": [
      "m155"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m121",
    "name": "欉正國",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m104"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m122",
    "name": "欉蘭香",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m105"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m123",
    "name": "欉月秀",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m105"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m124",
    "name": "欉麗敏",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m105"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m125",
    "name": "欉武雄",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m105"
    ],
    "spouses": [],
    "children": [
      "m156"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m126",
    "name": "欉光招",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m16"
    ],
    "spouses": [],
    "children": [
      "m157",
      "m158",
      "m159"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m127",
    "name": "欉廣鄉",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m16"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m128",
    "name": "欉強洲",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m16"
    ],
    "spouses": [],
    "children": [
      "m160",
      "m161",
      "m162"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m129",
    "name": "欉玉霞",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m16"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m130",
    "name": "欉慶淋",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m16"
    ],
    "spouses": [],
    "children": [
      "m163",
      "m164",
      "m165"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m131",
    "name": "欉春碧",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m16"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m209",
    "name": "欉明科",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m205"
    ],
    "spouses": [],
    "children": [
      "m232",
      "m233",
      "m234",
      "m235",
      "m236",
      "m237"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m210",
    "name": "欉龍妙",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m205"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m211",
    "name": "欉白孝",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m205"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m212",
    "name": "欉龍船",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m205"
    ],
    "spouses": [],
    "children": [
      "m238"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m213",
    "name": "欉龍舜",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m205"
    ],
    "spouses": [],
    "children": [
      "m239",
      "m240",
      "m241"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m214",
    "name": "欉龍琴",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m205"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m215",
    "name": "欉龍珠",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m205"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。少夭亡。"
  },
  {
    "id": "m216",
    "name": "欉枝梅",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m206"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m217",
    "name": "欉四川",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m206"
    ],
    "spouses": [],
    "children": [
      "m242"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m218",
    "name": "欉四縣",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m206"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m219",
    "name": "欉枝花",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m206"
    ],
    "spouses": [],
    "children": [
      "m243"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m220",
    "name": "欉緣玉",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m206"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m221",
    "name": "欉瑞清",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m206"
    ],
    "spouses": [],
    "children": [
      "m244"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m222",
    "name": "欉緣雀",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m206"
    ],
    "spouses": [],
    "children": [
      "m245"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m223",
    "name": "欉瑞文",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m206"
    ],
    "spouses": [],
    "children": [
      "m246"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m224",
    "name": "欉明源",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m207"
    ],
    "spouses": [],
    "children": [
      "m247"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m225",
    "name": "欉秀絨",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m207"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m226",
    "name": "欉秀參",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m207"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m227",
    "name": "欉明聰",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m207"
    ],
    "spouses": [],
    "children": [
      "m248",
      "m249",
      "m250"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m228",
    "name": "欉俊華",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m208"
    ],
    "spouses": [],
    "children": [
      "m251",
      "m252"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m229",
    "name": "欉淳湄",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m208"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m230",
    "name": "欉俊卿",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m208"
    ],
    "spouses": [],
    "children": [
      "m253",
      "m254"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m231",
    "name": "欉俊德",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m208"
    ],
    "spouses": [],
    "children": [
      "m255"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m310",
    "name": "欉文夫",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m304"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。少夭。"
  },
  {
    "id": "m311",
    "name": "欉武夫",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m304"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m312",
    "name": "欉文連",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m304"
    ],
    "spouses": [],
    "children": [
      "m328",
      "m329"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m313",
    "name": "欉坤龍",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m304"
    ],
    "spouses": [],
    "children": [
      "m330",
      "m331"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m314",
    "name": "欉坤寶",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m304"
    ],
    "spouses": [],
    "children": [
      "m332"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m315",
    "name": "欉玉林",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m304"
    ],
    "spouses": [],
    "children": [
      "m333",
      "m334"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m316",
    "name": "欉蘭枝",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m304"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m317",
    "name": "欉玉英",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m304"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m318",
    "name": "欉玉秀",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m304"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m319",
    "name": "欉宜燦",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m305"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m320",
    "name": "欉宜宏",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m305"
    ],
    "spouses": [],
    "children": [
      "m335",
      "m336"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m321",
    "name": "欉麗娟",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m305"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m322",
    "name": "欉育銘",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m306"
    ],
    "spouses": [],
    "children": [
      "m337"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m323",
    "name": "欉志輝",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m306"
    ],
    "spouses": [],
    "children": [
      "m338"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m324",
    "name": "欉偉武",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m307"
    ],
    "spouses": [],
    "children": [
      "m339"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m325",
    "name": "欉偉慈",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m307"
    ],
    "spouses": [],
    "children": [
      "m340"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m326",
    "name": "欉保全",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m308"
    ],
    "spouses": [],
    "children": [
      "m341",
      "m342"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m327",
    "name": "欉富貴",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m308"
    ],
    "spouses": [],
    "children": [
      "m343",
      "m344"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m359",
    "name": "欉文正",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m351"
    ],
    "spouses": [],
    "children": [
      "m364",
      "m365"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m360",
    "name": "欉芳禾",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m351"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m361",
    "name": "欉文成",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m351"
    ],
    "spouses": [],
    "children": [
      "m366",
      "m367",
      "m368"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m362",
    "name": "欉惠麗",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m351"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m363",
    "name": "欉文龍",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m351"
    ],
    "spouses": [],
    "children": [
      "m369",
      "m370",
      "m371"
    ],
    "bio": "第八世。"
  },
  {
    "id": "m372",
    "name": "欉立宇",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m352"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m373",
    "name": "欉思盈",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m352"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m374",
    "name": "欉郁鈞",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m353"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m375",
    "name": "欉啟億",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m355"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m376",
    "name": "欉啟立",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m355"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m377",
    "name": "欉吉祥",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m356"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m378",
    "name": "欉秋霞",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m356"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m379",
    "name": "欉群峯",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m356"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m380",
    "name": "欉仁慧",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m357"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m381",
    "name": "欉仁真",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m357"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m382",
    "name": "欉啟仁",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m357"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m383",
    "name": "欉逢民",
    "gender": "male",
    "generation": 8,
    "parents": [
      "m358"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m384",
    "name": "欉靜如",
    "gender": "female",
    "generation": 8,
    "parents": [
      "m358"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉清松",
    "generation": 8,
    "gender": "male",
    "id": "m404",
    "parents": [
      "m403"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉秋蕊",
    "generation": 8,
    "gender": "male",
    "id": "m405",
    "parents": [
      "m403"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉瓊瑞",
    "generation": 8,
    "gender": "male",
    "id": "m406",
    "parents": [
      "m403"
    ],
    "spouses": [],
    "children": [
      "m407",
      "m408",
      "m409",
      "m413"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉阿妙",
    "generation": 8,
    "gender": "male",
    "id": "m414",
    "parents": [
      "m403"
    ],
    "spouses": [],
    "children": [
      "m415"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉猛雄",
    "generation": 8,
    "gender": "male",
    "id": "m417",
    "parents": [
      "m403"
    ],
    "spouses": [],
    "children": [
      "m418",
      "m419",
      "m420"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉素霞",
    "generation": 8,
    "gender": "female",
    "id": "m421",
    "parents": [
      "m403"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉淑瓊",
    "generation": 8,
    "gender": "female",
    "id": "m422",
    "parents": [
      "m403"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉明常",
    "generation": 8,
    "gender": "male",
    "id": "m424",
    "parents": [
      "m423"
    ],
    "spouses": [],
    "children": [
      "m425",
      "m426",
      "m427",
      "m428",
      "m429"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉明煌",
    "generation": 8,
    "gender": "male",
    "id": "m430",
    "parents": [
      "m423"
    ],
    "spouses": [],
    "children": [
      "m431",
      "m432",
      "m433",
      "m434"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉永源",
    "generation": 8,
    "gender": "male",
    "id": "m441",
    "parents": [
      "m440"
    ],
    "spouses": [],
    "children": [
      "m442",
      "m443",
      "m444"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉素珍",
    "generation": 8,
    "gender": "female",
    "id": "m445",
    "parents": [
      "m440"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉能治",
    "generation": 8,
    "gender": "male",
    "id": "m447",
    "parents": [
      "m446"
    ],
    "spouses": [],
    "children": [
      "m448",
      "m451",
      "m453",
      "m454"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉能煌",
    "generation": 8,
    "gender": "male",
    "id": "m455",
    "parents": [
      "m446"
    ],
    "spouses": [],
    "children": [
      "m456"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉玉珠",
    "generation": 8,
    "gender": "female",
    "id": "m459",
    "parents": [
      "m446"
    ],
    "spouses": [],
    "children": [
      "m460",
      "m464"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉能和",
    "generation": 8,
    "gender": "male",
    "id": "m466",
    "parents": [
      "m446"
    ],
    "spouses": [],
    "children": [
      "m467",
      "m468",
      "m469"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉騰恩",
    "generation": 8,
    "gender": "male",
    "id": "m470",
    "parents": [
      "m446"
    ],
    "spouses": [],
    "children": [
      "m471",
      "m473",
      "m475"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉素貞",
    "generation": 8,
    "gender": "female",
    "id": "m476",
    "parents": [
      "m446"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉淑惠",
    "generation": 8,
    "gender": "female",
    "id": "m478",
    "parents": [
      "m477"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉永裕",
    "generation": 8,
    "gender": "male",
    "id": "m479",
    "parents": [
      "m477"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉榛鈴",
    "generation": 8,
    "gender": "male",
    "id": "m482",
    "parents": [
      "m481"
    ],
    "spouses": [],
    "children": [
      "m483",
      "m484",
      "m485",
      "m486",
      "m487"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉瓊玉",
    "generation": 8,
    "gender": "female",
    "id": "m488",
    "parents": [
      "m481"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉榛聲",
    "generation": 8,
    "gender": "male",
    "id": "m489",
    "parents": [
      "m481"
    ],
    "spouses": [],
    "children": [
      "m490",
      "m491"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉瓊芳",
    "generation": 8,
    "gender": "female",
    "id": "m492",
    "parents": [
      "m481"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉榛亮",
    "generation": 8,
    "gender": "male",
    "id": "m493",
    "parents": [
      "m481"
    ],
    "spouses": [],
    "children": [
      "m494",
      "m495",
      "m496"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉瓊芬",
    "generation": 8,
    "gender": "female",
    "id": "m497",
    "parents": [
      "m481"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉信吉",
    "generation": 8,
    "gender": "male",
    "id": "m499",
    "parents": [
      "m498"
    ],
    "spouses": [],
    "children": [
      "m500",
      "m501"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉瓊華",
    "generation": 8,
    "gender": "female",
    "id": "m502",
    "parents": [
      "m498"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉啟性",
    "generation": 8,
    "gender": "male",
    "id": "m503",
    "parents": [
      "m498"
    ],
    "spouses": [],
    "children": [
      "m504",
      "m505"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉啟翔",
    "generation": 8,
    "gender": "male",
    "id": "m506",
    "parents": [
      "m498"
    ],
    "spouses": [],
    "children": [
      "m507",
      "m508"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉鴛勳",
    "generation": 8,
    "gender": "male",
    "id": "m511",
    "parents": [
      "m510"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉永淋",
    "generation": 8,
    "gender": "male",
    "id": "m515",
    "parents": [
      "m514"
    ],
    "spouses": [],
    "children": [
      "m516",
      "m517"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉美玉",
    "generation": 8,
    "gender": "female",
    "id": "m518",
    "parents": [
      "m514"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉美玲",
    "generation": 8,
    "gender": "female",
    "id": "m519",
    "parents": [
      "m514"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉喚文",
    "generation": 8,
    "gender": "male",
    "id": "m520",
    "parents": [
      "m514"
    ],
    "spouses": [],
    "children": [
      "m521",
      "m522"
    ],
    "bio": "第八世。"
  },
  {
    "name": "欉阿秋",
    "generation": 8,
    "gender": "male",
    "id": "m524",
    "parents": [
      "m523"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉日紅",
    "generation": 8,
    "gender": "female",
    "id": "m525",
    "parents": [
      "m523"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉振程",
    "generation": 8,
    "gender": "male",
    "id": "m526",
    "parents": [
      "m523"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉燕聲",
    "generation": 8,
    "gender": "male",
    "id": "m530",
    "parents": [
      "m529"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉永伶",
    "generation": 8,
    "gender": "female",
    "id": "m531",
    "parents": [
      "m529"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉聖汝",
    "generation": 8,
    "gender": "female",
    "id": "m532",
    "parents": [
      "m529"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "name": "欉嘉玲",
    "generation": 8,
    "gender": "female",
    "id": "m534",
    "parents": [
      "m533"
    ],
    "spouses": [],
    "children": [],
    "bio": "第八世。"
  },
  {
    "id": "m35",
    "name": "欉美珠",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m20"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m36",
    "name": "欉美玲",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m20"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m37",
    "name": "欉建成",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m20"
    ],
    "spouses": [],
    "children": [
      "m59",
      "m60"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m38",
    "name": "欉雅菁",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m22"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m39",
    "name": "欉振卿",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m22"
    ],
    "spouses": [],
    "children": [
      "m61",
      "m62"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m40",
    "name": "欉振廷",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m22"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m41",
    "name": "欉俊杰",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m24"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m42",
    "name": "欉怡鈴",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m24"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m43",
    "name": "欉曼妮",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m25"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m44",
    "name": "欉冬妮",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m25"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m45",
    "name": "欉俊廷",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m25"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m46",
    "name": "欉禹綸",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m26"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m47",
    "name": "欉禹心",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m26"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m48",
    "name": "欉原立",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m27"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m49",
    "name": "欉媼秀",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m27"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m50",
    "name": "欉原正",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m27"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m51",
    "name": "欉怡心",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m28"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m52",
    "name": "欉鈺",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m28"
    ],
    "spouses": [],
    "children": [
      "m63"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m53",
    "name": "欉姵羽",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m28"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m54",
    "name": "欉泰源",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m28"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m55",
    "name": "欉哲暉",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m29"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m56",
    "name": "欉庭玉",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m29"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m57",
    "name": "欉晴雯",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m32"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m58",
    "name": "欉書霈",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m32"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m132",
    "name": "欉清吉",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m106"
    ],
    "spouses": [],
    "children": [
      "m166",
      "m167",
      "m168"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m133",
    "name": "欉清桐",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m106"
    ],
    "spouses": [],
    "children": [
      "m169",
      "m170",
      "m171"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m134",
    "name": "欉清松",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m106"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m135",
    "name": "欉玲芳",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m110"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m136",
    "name": "欉青岑",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m110"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m137",
    "name": "欉淑惠",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m110"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m138",
    "name": "欉利和",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m112"
    ],
    "spouses": [],
    "children": [
      "m172",
      "m173"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m139",
    "name": "欉佳宏",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m112"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m140",
    "name": "欉和志",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m112"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m141",
    "name": "欉美鳳",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m114"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m142",
    "name": "欉美麗",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m114"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m143",
    "name": "欉文祥",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m114"
    ],
    "spouses": [],
    "children": [
      "m174",
      "m175"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m144",
    "name": "欉朝坡",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m116"
    ],
    "spouses": [],
    "children": [
      "m176",
      "m177"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m145",
    "name": "欉淑貞",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m116"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m146",
    "name": "欉育政",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m116"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m147",
    "name": "欉淑芬",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m117"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m148",
    "name": "欉淑燕",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m117"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m149",
    "name": "欉士宇",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m117"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m150",
    "name": "欉于婷",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m118"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m151",
    "name": "欉俊丞",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m118"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m152",
    "name": "欉加池",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m119"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m153",
    "name": "欉冠仲",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m119"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m154",
    "name": "欉詩帆",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m119"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m155",
    "name": "欉宥瓚",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m119"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m156",
    "name": "欉子皓",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m125"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m157",
    "name": "欉煌嶙",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m126"
    ],
    "spouses": [],
    "children": [
      "m178",
      "m179"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m158",
    "name": "欉如敏",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m126"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m159",
    "name": "欉景逢",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m126"
    ],
    "spouses": [],
    "children": [
      "m180",
      "m181"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m160",
    "name": "欉靜文",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m128"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m161",
    "name": "欉靜宜",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m128"
    ],
    "spouses": [],
    "children": [
      "m182"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m162",
    "name": "欉秀祝",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m128"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m163",
    "name": "欉國治",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m130"
    ],
    "spouses": [],
    "children": [
      "m183",
      "m184"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m164",
    "name": "欉芳凌",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m130"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m165",
    "name": "欉鈴愛",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m130"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m232",
    "name": "欉宏詩",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m209"
    ],
    "spouses": [],
    "children": [
      "m256"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m233",
    "name": "欉朁分",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m209"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m234",
    "name": "欉朁玉",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m209"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m235",
    "name": "欉碧蓮",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m211"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m236",
    "name": "欉清全",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m211"
    ],
    "spouses": [],
    "children": [
      "m257",
      "m258",
      "m259",
      "m260",
      "m261"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m237",
    "name": "欉碧娥",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m211"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m238",
    "name": "欉定賢",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m211"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m239",
    "name": "欉忠豪",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m213"
    ],
    "spouses": [],
    "children": [
      "m262",
      "m263",
      "m264"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m240",
    "name": "欉金杰",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m213"
    ],
    "spouses": [],
    "children": [
      "m265"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m241",
    "name": "欉淑娟",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m213"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m242",
    "name": "欉順忠",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m217"
    ],
    "spouses": [],
    "children": [
      "m266",
      "m267"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m243",
    "name": "欉順權",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m217"
    ],
    "spouses": [],
    "children": [
      "m268"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m244",
    "name": "欉振萬",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m221"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m245",
    "name": "欉振坤",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m221"
    ],
    "spouses": [],
    "children": [
      "m269"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m246",
    "name": "欉勝皇",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m223"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m247",
    "name": "欉昌發",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m224"
    ],
    "spouses": [],
    "children": [
      "m270",
      "m271",
      "m272"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m248",
    "name": "欉雅真",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m227"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m249",
    "name": "欉雅慧",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m227"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m250",
    "name": "欉金加",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m227"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m251",
    "name": "欉靖升",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m228"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m252",
    "name": "欉逸萱",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m228"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m253",
    "name": "欉逸婷",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m230"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m254",
    "name": "欉逸欣",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m230"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m255",
    "name": "欉恩祈",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m231"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m328",
    "name": "欉冠璋",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m312"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。少夭。"
  },
  {
    "id": "m329",
    "name": "欉冠瑜",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m312"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m330",
    "name": "欉蕙君",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m313"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m331",
    "name": "欉宴仕",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m313"
    ],
    "spouses": [],
    "children": [
      "m345"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m332",
    "name": "欉宴仟",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m313"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m333",
    "name": "欉憲嘉",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m315"
    ],
    "spouses": [],
    "children": [
      "m346",
      "m347"
    ],
    "bio": "第九世。"
  },
  {
    "id": "m334",
    "name": "欉憲偉",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m315"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m335",
    "name": "欉弈銍",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m320"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m336",
    "name": "欉竑方",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m320"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m337",
    "name": "欉映華",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m322"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m338",
    "name": "欉家瑜",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m323"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m339",
    "name": "欉柏璁",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m324"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m340",
    "name": "欉俊彰",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m324"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m341",
    "name": "欉佑民",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m326"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m342",
    "name": "欉士堯",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m326"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m343",
    "name": "欉郁淳",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m327"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m344",
    "name": "欉荻超",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m327"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m364",
    "name": "欉俊霖",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m359"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m365",
    "name": "欉玉婷",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m359"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m366",
    "name": "欉祐德",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m359"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m367",
    "name": "欉志杰",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m361"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m368",
    "name": "欉志明",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m361"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m369",
    "name": "欉翊茹",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m361"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m370",
    "name": "欉敏華",
    "gender": "female",
    "generation": 9,
    "parents": [
      "m363"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m371",
    "name": "欉俊瑋",
    "gender": "male",
    "generation": 9,
    "parents": [
      "m363"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉奶華",
    "generation": 9,
    "gender": "female",
    "id": "m407",
    "parents": [
      "m406"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉美蓮",
    "generation": 9,
    "gender": "female",
    "id": "m408",
    "parents": [
      "m406"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉鴻增",
    "generation": 9,
    "gender": "male",
    "id": "m409",
    "parents": [
      "m406"
    ],
    "spouses": [],
    "children": [
      "m410",
      "m411",
      "m412"
    ],
    "bio": "第九世。"
  },
  {
    "name": "欉月燕",
    "generation": 9,
    "gender": "female",
    "id": "m413",
    "parents": [
      "m406"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉鴻涼",
    "generation": 9,
    "gender": "male",
    "id": "m415",
    "parents": [
      "m406"
    ],
    "spouses": [],
    "children": [
      "m416"
    ],
    "bio": "第九世。"
  },
  {
    "name": "欉良維",
    "generation": 9,
    "gender": "male",
    "id": "m418",
    "parents": [
      "m417"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉良綺",
    "generation": 9,
    "gender": "female",
    "id": "m419",
    "parents": [
      "m417"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉良惠",
    "generation": 9,
    "gender": "female",
    "id": "m420",
    "parents": [
      "m417"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉彥隆",
    "generation": 9,
    "gender": "male",
    "id": "m425",
    "parents": [
      "m424"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉莉瑾",
    "generation": 9,
    "gender": "female",
    "id": "m426",
    "parents": [
      "m424"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉彥蒲",
    "generation": 9,
    "gender": "male",
    "id": "m427",
    "parents": [
      "m424"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉慧瑾",
    "generation": 9,
    "gender": "female",
    "id": "m428",
    "parents": [
      "m424"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉彥維",
    "generation": 9,
    "gender": "male",
    "id": "m429",
    "parents": [
      "m424"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉信璋",
    "generation": 9,
    "gender": "male",
    "id": "m431",
    "parents": [
      "m430"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉家輔",
    "generation": 9,
    "gender": "male",
    "id": "m432",
    "parents": [
      "m430"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉信鴻",
    "generation": 9,
    "gender": "male",
    "id": "m433",
    "parents": [
      "m430"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉薏茹",
    "generation": 9,
    "gender": "female",
    "id": "m434",
    "parents": [
      "m430"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉奕綺",
    "generation": 9,
    "gender": "female",
    "id": "m442",
    "parents": [
      "m441"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉思飴",
    "generation": 9,
    "gender": "female",
    "id": "m443",
    "parents": [
      "m441"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉奕如",
    "generation": 9,
    "gender": "female",
    "id": "m444",
    "parents": [
      "m441"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉子銘",
    "generation": 9,
    "gender": "male",
    "id": "m448",
    "parents": [
      "m447"
    ],
    "spouses": [],
    "children": [
      "m449",
      "m450"
    ],
    "bio": "第九世。"
  },
  {
    "name": "欉裕倫",
    "generation": 9,
    "gender": "male",
    "id": "m451",
    "parents": [
      "m447"
    ],
    "spouses": [],
    "children": [
      "m452"
    ],
    "bio": "第九世。"
  },
  {
    "name": "欉國正",
    "generation": 9,
    "gender": "male",
    "id": "m453",
    "parents": [
      "m447"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉偉程",
    "generation": 9,
    "gender": "male",
    "id": "m454",
    "parents": [
      "m447"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉俊華",
    "generation": 9,
    "gender": "male",
    "id": "m456",
    "parents": [
      "m455"
    ],
    "spouses": [],
    "children": [
      "m457",
      "m458"
    ],
    "bio": "第九世。"
  },
  {
    "name": "欉俊豪",
    "generation": 9,
    "gender": "male",
    "id": "m460",
    "parents": [
      "m455"
    ],
    "spouses": [],
    "children": [
      "m461",
      "m462",
      "m463"
    ],
    "bio": "第九世。"
  },
  {
    "name": "欉俊瑋",
    "generation": 9,
    "gender": "male",
    "id": "m464",
    "parents": [
      "m455"
    ],
    "spouses": [],
    "children": [
      "m465"
    ],
    "bio": "第九世。"
  },
  {
    "name": "欉方怡",
    "generation": 9,
    "gender": "female",
    "id": "m467",
    "parents": [
      "m466"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉家慧",
    "generation": 9,
    "gender": "female",
    "id": "m468",
    "parents": [
      "m466"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉俊義",
    "generation": 9,
    "gender": "male",
    "id": "m469",
    "parents": [
      "m466"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉玟賓",
    "generation": 9,
    "gender": "male",
    "id": "m471",
    "parents": [
      "m470"
    ],
    "spouses": [],
    "children": [
      "m472"
    ],
    "bio": "第九世。"
  },
  {
    "name": "欉上維",
    "generation": 9,
    "gender": "male",
    "id": "m473",
    "parents": [
      "m470"
    ],
    "spouses": [],
    "children": [
      "m474"
    ],
    "bio": "第九世。"
  },
  {
    "name": "欉上銓",
    "generation": 9,
    "gender": "male",
    "id": "m475",
    "parents": [
      "m470"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉浩慧",
    "generation": 9,
    "gender": "female",
    "id": "m483",
    "parents": [
      "m482"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉培元",
    "generation": 9,
    "gender": "male",
    "id": "m484",
    "parents": [
      "m482"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉浩茹",
    "generation": 9,
    "gender": "female",
    "id": "m485",
    "parents": [
      "m482"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉培隆",
    "generation": 9,
    "gender": "male",
    "id": "m486",
    "parents": [
      "m482"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉浩敏",
    "generation": 9,
    "gender": "female",
    "id": "m487",
    "parents": [
      "m482"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉培欣",
    "generation": 9,
    "gender": "female",
    "id": "m490",
    "parents": [
      "m489"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉心怡",
    "generation": 9,
    "gender": "female",
    "id": "m491",
    "parents": [
      "m489"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉仁賢",
    "generation": 9,
    "gender": "male",
    "id": "m494",
    "parents": [
      "m489"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉郁媛",
    "generation": 9,
    "gender": "female",
    "id": "m495",
    "parents": [
      "m493"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉贊文",
    "generation": 9,
    "gender": "male",
    "id": "m496",
    "parents": [
      "m493"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉欣芳",
    "generation": 9,
    "gender": "female",
    "id": "m500",
    "parents": [
      "m499"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉欣懿",
    "generation": 9,
    "gender": "female",
    "id": "m501",
    "parents": [
      "m499"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉宜婷",
    "generation": 9,
    "gender": "female",
    "id": "m504",
    "parents": [
      "m503"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉建云",
    "generation": 9,
    "gender": "male",
    "id": "m505",
    "parents": [
      "m503"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉珊慈",
    "generation": 9,
    "gender": "female",
    "id": "m507",
    "parents": [
      "m506"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉致賢",
    "generation": 9,
    "gender": "male",
    "id": "m508",
    "parents": [
      "m506"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉家弘",
    "generation": 9,
    "gender": "male",
    "id": "m516",
    "parents": [
      "m515"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉玉婷",
    "generation": 9,
    "gender": "female",
    "id": "m517",
    "parents": [
      "m515"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉彥瑜",
    "generation": 9,
    "gender": "female",
    "id": "m521",
    "parents": [
      "m520"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "name": "欉彥銘",
    "generation": 9,
    "gender": "male",
    "id": "m522",
    "parents": [
      "m520"
    ],
    "spouses": [],
    "children": [],
    "bio": "第九世。"
  },
  {
    "id": "m59",
    "name": "欉紋均",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m37"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m60",
    "name": "欉映如",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m37"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m61",
    "name": "欉品綸",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m39"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m62",
    "name": "欉承祐",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m39"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m63",
    "name": "欉正豪",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m52"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m166",
    "name": "欉孟瑄",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m132"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m167",
    "name": "欉國城",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m132"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m168",
    "name": "欉玉蓁",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m132"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m169",
    "name": "欉柏菖",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m133"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m170",
    "name": "欉于晴",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m133"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m171",
    "name": "欉玟升",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m133"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m172",
    "name": "欉兆佑",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m138"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m173",
    "name": "欉永昕",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m139"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m174",
    "name": "欉晉鋒",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m143"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m175",
    "name": "欉鈺婷",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m143"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m176",
    "name": "欉俞燁",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m144"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m177",
    "name": "欉靖淳",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m144"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m178",
    "name": "欉家郁",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m157"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m179",
    "name": "欉家暄",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m157"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m180",
    "name": "欉家新",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m159"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m181",
    "name": "欉家誼",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m159"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m182",
    "name": "欉煥智",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m161"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m183",
    "name": "欉暐婷",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m163"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m184",
    "name": "欉妍如",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m163"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m256",
    "name": "欉泳翰",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m232"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m257",
    "name": "欉慧芬",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m236"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m258",
    "name": "欉寶鈴",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m236"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m259",
    "name": "欉有儒",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m236"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m260",
    "name": "欉能慧",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m238"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m261",
    "name": "欉能靖",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m238"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m262",
    "name": "欉鉦祐",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m239"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m263",
    "name": "欉煒庭",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m239"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m264",
    "name": "欉婕晞",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m239"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m265",
    "name": "欉竑語",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m240"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m266",
    "name": "欉期欣",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m242"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m267",
    "name": "欉力萍",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m242"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m268",
    "name": "欉登峰",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m243"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m269",
    "name": "欉明啟",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m245"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m270",
    "name": "欉翊婷",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m247"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m271",
    "name": "欉銘品",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m247"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m272",
    "name": "欉祥正",
    "gender": "male",
    "generation": 10,
    "parents": [
      "m247"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m345",
    "name": "欉育貞",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m331"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m346",
    "name": "欉芊芊",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m333"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "id": "m347",
    "name": "欉芊蕙",
    "gender": "female",
    "generation": 10,
    "parents": [
      "m333"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉尉耀",
    "generation": 10,
    "gender": "male",
    "id": "m410",
    "parents": [
      "m409"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉玳榕",
    "generation": 10,
    "gender": "female",
    "id": "m411",
    "parents": [
      "m409"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉尉世",
    "generation": 10,
    "gender": "male",
    "id": "m412",
    "parents": [
      "m409"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉明貞",
    "generation": 10,
    "gender": "female",
    "id": "m416",
    "parents": [
      "m415"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉智傑",
    "generation": 10,
    "gender": "male",
    "id": "m449",
    "parents": [
      "m448"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉思飴",
    "generation": 10,
    "gender": "female",
    "id": "m450",
    "parents": [
      "m448"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉宥竹",
    "generation": 10,
    "gender": "male",
    "id": "m452",
    "parents": [
      "m451"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉莉涓",
    "generation": 10,
    "gender": "female",
    "id": "m457",
    "parents": [
      "m456"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉鈺如",
    "generation": 10,
    "gender": "female",
    "id": "m458",
    "parents": [
      "m456"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉錡",
    "generation": 10,
    "gender": "male",
    "id": "m461",
    "parents": [
      "m460"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉瑞騰",
    "generation": 10,
    "gender": "male",
    "id": "m462",
    "parents": [
      "m460"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉靖",
    "generation": 10,
    "gender": "male",
    "id": "m463",
    "parents": [
      "m460"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉家睿",
    "generation": 10,
    "gender": "male",
    "id": "m465",
    "parents": [
      "m464"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉沛祈",
    "generation": 10,
    "gender": "female",
    "id": "m472",
    "parents": [
      "m471"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  },
  {
    "name": "欉品亘",
    "generation": 10,
    "gender": "male",
    "id": "m474",
    "parents": [
      "m473"
    ],
    "spouses": [],
    "children": [],
    "bio": "第十世。"
  }
];
