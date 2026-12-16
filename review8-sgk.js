// Văn Uyển 13.1 – chỉnh sửa và bổ sung học liệu lớp 8; không đổi chỉ số cũ.
(()=>{
const edits=[
  {
    "id": "tam-dai",
    "i": 6,
    "old": "Qua lời chống chế, thầy muốn người cha ngầm hiểu rằng vì sao mình dạy chữ kê theo cách ấy?",
    "fields": {
      "question": "Ngoài lời khẳng định biết chữ kê, lời chống chế của thầy còn ngầm tạo ấn tượng gì?",
      "options": [
        "Thầy dạy sâu hơn mức thông thường",
        "Thầy muốn thôi dạy vì bị chất vấn",
        "Thầy muốn người cha cùng kiểm tra sách",
        "Thầy chỉ muốn học trò học thuộc mặt chữ"
      ],
      "explanation": "Thầy nói trực tiếp rằng biết chữ kê, còn ngầm tạo ấn tượng rằng mình có cách dạy sâu hơn. Lời chống chế nhằm che giấu việc dạy sai."
    }
  },
  {
    "id": "vinh-khoa",
    "i": 2,
    "old": "Trong “nhân tài”, yếu tố nào nghĩa là người?",
    "fields": {
      "question": "Từ nào có yếu tố nhân (人) cùng nghĩa với nhân trong nhân tài?",
      "options": [
        "Nhân ái",
        "Nhân quả",
        "Nhân lực",
        "Nhân bánh"
      ],
      "explanation": "Nhân lực (人力) là sức người, nguồn lực con người. Nhân quả có nhân 因 là nguyên nhân; nhân bánh là phần bên trong. Nhân ái (仁愛) có nhân 仁 là lòng nhân, không phải 人."
    }
  },
  {
    "id": "vinh-khoa",
    "i": 8,
    "old": "Chọn các chi tiết trực tiếp cho thấy cảnh thi cử thiếu vẻ trang nghiêm.",
    "fields": {
      "question": "Chọn các nhận định đúng về nghệ thuật khắc họa cảnh thi ở hai câu thực."
    }
  },
  {
    "id": "tien-si-giay",
    "i": 12,
    "old": "Hình ảnh tiến sĩ giấy có hai lớp nghĩa nào?",
    "fields": {
      "options": [
        "Hình nhân giấy và biểu tượng danh vị thiếu thực chất",
        "Hình nhân giấy và biểu tượng tài năng được xã hội trọng dụng",
        "Hình nhân giấy và bằng chứng về tính nghiêm minh của khoa cử",
        "Hình nhân giấy và lời ca ngợi danh vị của người đỗ đạt"
      ],
      "explanation": "Danh xưng khoa bảng đối lập với giấy, nét son, giá hời và kết luận đồ chơi. Từ đó hình tượng gợi lời phê phán danh vị thiếu thực chất."
    }
  },
  {
    "id": "tien-si-giay",
    "i": 18,
    "old": "Lí giải ý nghĩa hình ảnh tiến sĩ giấy ở nhan đề.",
    "fields": {
      "question": "Vì sao nhan đề Tiến sĩ giấy đặt danh xưng khoa bảng bên cạnh chất liệu bình thường? Trình bày 3–4 câu.",
      "model": "Tiến sĩ là danh xưng gắn với học vị cao, còn giấy là chất liệu tạo hình nhân. Nhan đề đặt hai yếu tố cạnh nhau, báo trước sự đối lập giữa vẻ ngoài trang trọng và bản chất thiếu thực chất. Nhờ vậy, nhan đề gợi tiếng cười mỉa mai và hướng người đọc tới vấn đề hư danh.",
      "criteria": [
        "Nhận diện hai yếu tố của nhan đề",
        "Giải thích sự tương phản",
        "Nêu hiệu quả trào phúng"
      ]
    }
  },
  {
    "id": "g8-vinh-khoa-thi",
    "i": 3,
    "old": "Phân tích tác dụng của hai từ láy lôi thôi và ậm ọe.",
    "fields": {
      "question": "Phân tích tác dụng phối hợp của đảo ngữ và từ tượng hình, từ tượng thanh ở hai câu đầu đoạn trích.",
      "model": "Lôi thôi gợi dáng vẻ nhếch nhác của sĩ tử, ậm ọe gợi âm thanh thiếu rõ ràng của quan trường. Hai từ được đưa lên đầu câu, nhấn mạnh sự thiếu trang nghiêm ngay từ điểm mở đầu của từng hình ảnh. Kết hợp với phép đối, cách diễn đạt tạo bức tranh khoa thi nhốn nháo và giọng châm biếm.",
      "criteria": [
        "Chỉ ra đảo ngữ và hai từ",
        "Phân biệt giá trị gợi hình, gợi thanh",
        "Nêu hiệu quả trong ngữ cảnh"
      ],
      "type": "Thi Ngữ – Thực hành tiếng Việt"
    }
  },
  {
    "id": "g8-vinh-khoa-thi",
    "i": 5,
    "old": "Nhận xét thái độ của tác giả qua đoạn trích.",
    "fields": {
      "question": "Vì sao không nên hiểu bốn câu thơ giữa chỉ là lời chế giễu ngoại hình của người dự thi?",
      "model": "Hai câu thực khắc họa cả người thi và người coi thi trong cảnh nhếch nhác, ồn ào. Hai câu luận lại đưa vào hình ảnh quan sứ, mụ đầm với dấu hiệu phô trương quyền thế. Vì vậy, tiếng cười hướng vào thực trạng khoa cử mất vẻ trang nghiêm, đồng thời gợi nỗi đau trước tình cảnh đất nước thời thực dân.",
      "criteria": [
        "Khai thác cả hai cặp câu",
        "Mở rộng đối tượng phê phán có căn cứ",
        "Diễn đạt phù hợp, tránh suy diễn"
      ]
    }
  },
  {
    "id": "g8-thi-khoac",
    "i": 4,
    "old": "Đặt câu với từ trung thực.",
    "fields": {
      "question": "Đặt một câu với từ trung thực và giải thích vì sao từ đó phù hợp với nội dung phê phán của truyện.",
      "model": "Mỗi học sinh cần trung thực khi báo cáo kết quả làm việc nhóm. Trung thực là tôn trọng sự thật, không gian dối; phẩm chất ấy đối lập với việc các quan bịa chuyện để hơn thua.",
      "criteria": [
        "Câu hoàn chỉnh, sử dụng đúng từ",
        "Giải thích nghĩa và liên hệ truyện"
      ]
    }
  },
  {
    "id": "g8-ha-tien",
    "i": 4,
    "old": "Nếu người gặp nạn nói “Đắt quá!”, lời nói hàm ý gì?",
    "fields": {
      "question": "Trong tình huống mặc cả tiền cứu nạn, nếu nhân vật nói “Đắt quá!”, hãy phân biệt nghĩa tường minh và nghĩa hàm ẩn có thể suy ra.",
      "model": "Nghĩa tường minh: nhân vật đánh giá mức tiền là quá cao. Nghĩa hàm ẩn trong hoàn cảnh mặc cả: nhân vật không muốn chấp nhận mức đó và muốn người cứu giảm giá. Cần căn cứ tình huống để suy ra ý muốn giảm giá.",
      "criteria": [
        "Tách nội dung nói trực tiếp và điều suy ra",
        "Nêu căn cứ ngữ cảnh"
      ]
    }
  },
  {
    "id": "g8-ke-ngoc",
    "i": 3,
    "old": "Viết đoạn 6–8 dòng nêu bài học từ tình huống.",
    "fields": {
      "model": "Câu chuyện nhắc em cần suy nghĩ độc lập trước khi hành động. Người giàu trong tình huống thường làm theo người khác mà không xét đúng sai. Khi bị chê, anh lại lấy của cải để chứng tỏ mình hiểu biết. Thực ra, tiền bạc không thể thay thế kiến thức và năng lực suy xét. Khi được góp ý về một bài làm, em sẽ kiểm tra lại căn cứ trước khi sửa. Nếu mắc lỗi, em cần thừa nhận và tìm cách học hỏi.",
      "criteria": [
        "Nêu bài học có căn cứ",
        "Giải thích bằng chi tiết",
        "Liên hệ một việc cụ thể"
      ]
    }
  },
  {
    "id": "tien-si-giay",
    "i": 10,
    "old": "Đối lập giữa vẻ ngoài của hình nhân và chất liệu giấy giúp người đọc suy ra điều gì?",
    "fields": {
      "type": "Đọc hiểu thơ",
      "options": [
        "Danh vị phô trương có thể thiếu thực chất",
        "Danh vị thật luôn được quyết định bởi y phục trang trọng",
        "Giá trị của một học vị phụ thuộc chủ yếu vào đồ vật tượng trưng",
        "Tiếng cười chủ yếu hướng vào sự giản dị của vật liệu làm đồ chơi"
      ]
    }
  },
  {
    "id": "hoi-tay",
    "i": 10,
    "old": "Khi đọc các trò vui trong bài, căn cứ nào cần kết hợp để hiểu thái độ trào phúng?",
    "fields": {
      "type": "Đọc hiểu thơ"
    }
  },
  {
    "id": "sam-thai-thu",
    "i": 6,
    "old": "Giải thích ý nghĩa hàm ẩn của câu hỏi cuối bài và nêu ít nhất một căn cứ từ hai câu cuối.",
    "fields": {
      "type": "Thi Ngữ – Thực hành tiếng Việt"
    }
  },
  {
    "id": "treo-bien",
    "i": 9,
    "old": "Chủ đề của truyện Treo biển là gì?",
    "fields": {
      "options": [
        "Phê phán việc tiếp nhận góp ý thiếu chính kiến",
        "Phê phán người bán hàng thiếu trung thực về chất lượng sản phẩm",
        "Phê phán khách hàng không biết quan tâm tới lợi ích người bán",
        "Khuyên chỉ tin vào nhận xét của những người cùng nghề"
      ]
    }
  },
  {
    "id": "tien-si-giay",
    "i": 0,
    "old": "“Văn khôi” (文魁) có nghĩa gì trong ngữ cảnh khoa cử?",
    "fields": {
      "options": [
        "Người đỗ đạt cao, đứng đầu về văn chương/khoa cử",
        "Người chuyên khảo cứu và sao chép văn bản",
        "Người giám sát việc tổ chức khoa thi",
        "Người đảm nhiệm việc đề danh trên bảng thi"
      ]
    }
  },
  {
    "id": "tam-dai",
    "i": 4,
    "old": "Lời bịa về họ hàng của con gà ở đoạn kết nổi bật bởi thủ pháp nào?",
    "fields": {
      "options": [
        "Lặp nguyên vẹn lời dạy sai ban đầu",
        "Chi tiết gây bất ngờ",
        "Thay đổi điểm nhìn sang học trò",
        "Giải thích nguyên nhân thầy được mời dạy"
      ]
    }
  },
  {
    "id": "g8-ke-ngoc",
    "i": 2,
    "old": "Chủ đề phù hợp nhất là gì?",
    "fields": {
      "question": "Chủ đề phù hợp nhất với tình huống người giàu thiếu suy xét là gì?"
    }
  }
];
const units=[
  {
    "id": "g8-lai-tan",
    "grade": 8,
    "semester": 1,
    "genre": "Thơ trào phúng",
    "title": "Lai Tân – đọc hiểu",
    "theme": "Tiếng cười châm biếm bộ máy cai trị",
    "text": "Tóm lược bản dịch nghĩa: người đứng đầu nhà giam ngày ngày đánh bạc; cảnh trưởng tham lam lấy tiền của phạm nhân bị áp giải; huyện trưởng chong đèn làm việc công. Câu kết nhận xét Lai Tân vẫn thái bình như trước. Bản tóm lược để luyện đọc, không phải nguyên văn bản dịch thơ.",
    "source": "Hồ Chí Minh, Nhật kí trong tù; SGK Ngữ văn 8, tập một, Bài 4, tr. 85–86 (ảnh đối chiếu).",
    "icon": "詩",
    "qs": []
  },
  {
    "id": "g8-hai-kich",
    "grade": 8,
    "semester": 1,
    "genre": "Hài kịch",
    "title": "Hài kịch – lời thoại và xung đột",
    "theme": "Thói háo danh",
    "text": "Đoạn kịch tự soạn. [Phòng khách. Một người chủ mới khoác áo sang, liên tục soi gương.] Chủ: Từ nay anh cứ gọi tôi là ngài nhé! Người giúp việc: Thưa ngài, hóa đơn chiếc áo vẫn chưa thanh toán ạ. Chủ: [Hạ giọng] Thế thì cứ gọi tôi là ông như trước. Người giúp việc: Vâng, thưa ông.",
    "source": "Tình huống tự soạn theo tri thức hài kịch, SGK Bài 5, tr. 100; không phải trích Mô-li-e.",
    "icon": "🎭",
    "qs": []
  },
  {
    "id": "g8-ca-dao",
    "grade": 8,
    "semester": 1,
    "genre": "Ca dao trào phúng",
    "title": "Con mèo mà trèo cây cau",
    "theme": "Mỉa mai và đối đáp dân gian",
    "text": "Con mèo mà trèo cây cau\nHỏi thăm chú chuột đi đâu vắng nhà\nChú chuột đi chợ đường xa\nMua mắm mua muối giỗ cha con mèo.",
    "source": "Ca dao dân gian Việt Nam; bản in trong SGK Ngữ văn 8, tập một, Bài 5, tr. 111.",
    "icon": "♫",
    "qs": []
  },
  {
    "id": "g8-tieng-viet",
    "grade": 8,
    "semester": 1,
    "genre": "Thực hành tiếng Việt",
    "title": "Từ ngữ và nghĩa trong giao tiếp",
    "theme": "Sắc thái, Hán Việt, câu hỏi tu từ",
    "text": "Các ví dụ trong câu hỏi do người biên soạn tạo để luyện tập. Hãy căn cứ ngữ cảnh thay vì chỉ dựa vào từ khóa.",
    "source": "SGK Ngữ văn 8, tập một: Bài 2, Bài 4 tr. 81, 84, 86–87; Bài 5 tr. 100, 107, 113.",
    "icon": "字",
    "qs": []
  },
  {
    "id": "g8-viet",
    "grade": 8,
    "semester": 1,
    "genre": "Kĩ năng viết",
    "title": "Luyện lập luận và phân tích thơ trào phúng",
    "theme": "Từ đọc đến viết",
    "text": "Luyện hai kiểu bài: phân tích tác phẩm văn học (thơ trào phúng) và nghị luận về một vấn đề đời sống (một thói xấu của con người trong xã hội hiện đại). Các ví dụ dưới đây tự soạn.",
    "source": "SGK Ngữ văn 8, tập một, Bài 4 tr. 94–98; Bài 5 tr. 114–120.",
    "icon": "筆",
    "qs": []
  }
];
const additions={
  "vinh-khoa": [
    {
      "type": "Thi Vận – Thể thơ, vần, nhịp",
      "kind": "single",
      "level": "Nhận biết",
      "question": "Dựa vào tiếng thứ hai của câu đầu, bài thơ thuộc luật nào?",
      "options": [
        "Luật bằng vì tiếng nước mang thanh sắc",
        "Luật trắc vì tiếng nước mang thanh sắc",
        "Luật trắc vì tiếng khoa mang thanh ngang",
        "Luật bằng vì tiếng nhà mang thanh huyền"
      ],
      "answer": 1,
      "explanation": "Tiếng thứ hai là nước, thanh sắc thuộc trắc. Luật bằng/trắc căn cứ tiếng thứ hai câu đầu.",
      "refs": []
    },
    {
      "type": "Thi Vận – Thể thơ, vần, nhịp",
      "kind": "multi",
      "level": "Thông hiểu",
      "question": "Các cặp câu nào sau đây niêm với nhau theo thanh tiếng thứ hai?",
      "options": [
        "Câu 1 và 8 (nước / cổ)",
        "Câu 2 và 3 (Nam / thôi)",
        "Câu 3 và 4 (thôi / ọe)",
        "Câu 4 và 5 (ọe / cắm)",
        "Câu 6 và 7 (lê / tài)"
      ],
      "answer": [
        0,
        1,
        3,
        4
      ],
      "explanation": "Niêm ở các cặp 1–8, 2–3, 4–5, 6–7; tiếng thứ hai cùng nhóm thanh.",
      "refs": []
    },
    {
      "type": "Thi Vận – Thể thơ, vần, nhịp",
      "kind": "single",
      "level": "Nhận biết",
      "question": "Nhóm tiếng gieo vần chân của bài là nhóm nào?",
      "options": [
        "Khoa – Hà – lọ – loa – nhà",
        "Hà – loa – đến – ra – nhà",
        "Khoa – Hà – loa – ra – nhà",
        "Khoa – lọ – đến – đó – nhà"
      ],
      "answer": 2,
      "explanation": "Các tiếng cuối câu 1, 2, 4, 6, 8 hiệp vần a/oa, đều thuộc thanh bằng.",
      "refs": []
    },
    {
      "type": "Thi Ngữ – Thực hành tiếng Việt",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Nhận xét nào đúng nhất về “Lôi thôi sĩ tử vai đeo lọ”?",
      "options": [
        "Đảo vị ngữ gợi dáng vẻ lên đầu để nhấn mạnh sự nhếch nhác",
        "Đảo trạng ngữ chỉ thời gian lên đầu để xác định niên đại",
        "Đảo bổ ngữ chỉ vật dụng lên đầu để nhấn mạnh chiếc lọ",
        "Không có sự thay đổi trật tự thông thường vì sĩ tử đứng đầu câu"
      ],
      "answer": 0,
      "explanation": "Lôi thôi được đưa lên trước sĩ tử, làm nổi bật vẻ luộm thuộm ngay đầu câu.",
      "refs": []
    }
  ],
  "tien-si-giay": [
    {
      "type": "Thi Vận – Thể thơ, vần, nhịp",
      "kind": "single",
      "level": "Nhận biết",
      "question": "Các tiếng thứ 2, 4, 6 của câu “Cũng cờ, cũng biển, cũng cân đai” có mô hình thanh nào?",
      "options": [
        "T–B–T",
        "B–T–B",
        "B–B–T",
        "T–T–B"
      ],
      "answer": 1,
      "explanation": "Cờ (huyền), biển (hỏi), cân (ngang) tương ứng B–T–B.",
      "refs": []
    }
  ],
  "sam-thai-thu": [
    {
      "type": "Thi Vận – Thể thơ, vần, nhịp",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Nhận xét nào đúng về thể thơ của văn bản đang hiển thị?",
      "options": [
        "Thất ngôn tứ tuyệt, bốn câu bảy tiếng, bắt buộc đối câu 2–3",
        "Ngũ ngôn tứ tuyệt, bốn câu năm tiếng",
        "Thất ngôn bát cú, rút bớt bốn câu",
        "Thất ngôn tứ tuyệt, bốn câu bảy tiếng, không bắt buộc đối"
      ],
      "answer": 3,
      "explanation": "Bài có bốn câu, mỗi câu bảy tiếng; tứ tuyệt không bắt buộc có phép đối như bát cú.",
      "refs": []
    },
    {
      "type": "Thi Ngữ – Thực hành tiếng Việt",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Câu hỏi cuối bài có chức năng chính nào?",
      "options": [
        "Hỏi người đọc số lượng công trạng của vị thái thú",
        "Bày tỏ sự nghi ngờ và thách thức danh tiếng của đối tượng",
        "Yêu cầu người nghe kể lại lịch sử ngôi đền",
        "Hỏi đường đến ngôi đền"
      ],
      "answer": 1,
      "explanation": "Câu hỏi tu từ dùng để chất vấn, bộc lộ thái độ coi nhẹ danh tiếng của đối tượng; không chờ thông tin về số lượng.",
      "refs": []
    }
  ],
  "hoi-tay": [
    {
      "type": "Đọc hiểu thơ",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Đặt từ thăng bình ở đầu bài bên lời bình cuối, giọng điệu nào nổi bật?",
      "options": [
        "Tán thưởng trang trọng, nhất quán từ đầu đến cuối",
        "Mỉa mai – châm biếm: vẻ thanh bình bên ngoài bị phủ định bởi cảm giác nhục ở cuối bài",
        "Đả kích bằng lời nguyền rủa trực tiếp trong mọi câu",
        "Hài hước thuần túy, không có thái độ trước thời cuộc"
      ],
      "answer": 1,
      "explanation": "Thăng bình gợi trạng thái yên ổn nhưng câu cuối lại bộc lộ nỗi nhục, tạo khoảng cách mỉa mai giữa bề mặt và thực chất.",
      "refs": []
    }
  ],
  "g8-lai-tan": [
    {
      "type": "Đọc hiểu thơ",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Hai nhân vật đầu được khắc họa chủ yếu qua phương diện nào?",
      "options": [
        "Hành động trái với chức trách của họ",
        "Ngoại hình tương phản với trang phục",
        "Lời đối thoại tranh cãi về công việc",
        "Hoàn cảnh gia đình khiến họ phạm lỗi"
      ],
      "answer": 0,
      "explanation": "Ban trưởng đánh bạc, cảnh trưởng lấy tiền phạm nhân: hành động làm bật sự tha hóa của những người có chức trách.",
      "refs": []
    },
    {
      "type": "Đọc hiểu thơ",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Vì sao lời nhận xét cuối tạo tiếng cười châm biếm?",
      "options": [
        "Vì toàn bài chỉ ca ngợi sự yên ổn của Lai Tân",
        "Vì nhận xét thái bình trái ngược những việc tiêu cực đã kể",
        "Vì người kể bất ngờ chuyển sang một địa phương khác",
        "Vì mọi nhân vật đều bị trừng phạt ngay sau đó"
      ],
      "answer": 1,
      "explanation": "Lời nhận xét bề ngoài bình thản tương phản với hành vi của các chức dịch, làm lộ nghịch lí của cái gọi là thái bình.",
      "refs": []
    },
    {
      "type": "Đọc hiểu thơ",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Cách hiểu nào thận trọng nhất về chi tiết huyện trưởng chong đèn?",
      "options": [
        "Khẳng định ông ta hút thuốc phiện vì câu thơ nói rõ",
        "Khẳng định ông ta là người duy nhất liêm khiết",
        "Đặt chi tiết trong mạch châm biếm, không khẳng định hành vi cụ thể mà văn bản không nói",
        "Bỏ qua chi tiết vì không liên quan đến bộ máy cai trị"
      ],
      "answer": 2,
      "explanation": "Văn bản nói chong đèn làm việc công; giọng điệu toàn bài cho phép đọc với sắc thái mỉa mai nhưng không đủ căn cứ xác quyết hành vi khác.",
      "refs": []
    },
    {
      "type": "Đọc hiểu thơ",
      "kind": "written",
      "level": "Vận dụng",
      "question": "Viết 4–5 câu phân tích mâu thuẫn giữa lời kết và hai chi tiết mở đầu.",
      "options": [],
      "answer": true,
      "model": "Hai câu đầu cho thấy người đứng đầu nhà giam đánh bạc và cảnh trưởng kiếm tiền từ phạm nhân. Đây là những hành vi trái chức trách. Lời kết lại nhận xét Lai Tân vẫn thái bình, tạo mâu thuẫn giữa vẻ ổn định được tuyên bố và thực tế tiêu cực. Cách kết thúc bình thản mà mỉa mai làm nổi bật sự tha hóa của bộ máy cai trị.",
      "criteria": [
        "Dẫn hai chi tiết",
        "Giải thích nghịch lí",
        "Nêu hiệu quả giọng điệu"
      ],
      "explanation": "Đối chiếu theo các tiêu chí; chấp nhận cách diễn đạt có căn cứ khác.",
      "refs": []
    }
  ],
  "g8-hai-kich": [
    {
      "type": "Đọc hiểu truyện",
      "kind": "single",
      "level": "Nhận biết",
      "question": "Phần đặt trong ngoặc vuông có chức năng gì?",
      "options": [
        "Lời kể của nhân vật chính",
        "Chỉ dẫn sân khấu về không gian và hành động",
        "Lời bình của khán giả",
        "Lời đối thoại của người giúp việc"
      ],
      "answer": 1,
      "explanation": "Chỉ dẫn sân khấu giúp hình dung bối cảnh, hành động, giọng điệu để diễn kịch.",
      "refs": []
    },
    {
      "type": "Đọc hiểu truyện",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Xung đột gây cười nổi bật nhất trong đoạn là gì?",
      "options": [
        "Người chủ muốn được tôn xưng nhưng không đủ khả năng thanh toán chiếc áo",
        "Người giúp việc không biết cách gọi tên người chủ",
        "Hai nhân vật bất đồng về giá bán chiếc gương",
        "Người chủ muốn đổi áo nhưng không có phòng thay"
      ],
      "answer": 0,
      "explanation": "Cái vẻ ngoài sang trọng và mong muốn địa vị tương phản với tình trạng thực tế; đó là mâu thuẫn tạo tiếng cười.",
      "refs": []
    },
    {
      "type": "Thủ pháp gây cười",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Lời thoại của người giúp việc gây cười chủ yếu vì sao?",
      "options": [
        "Dùng lối nói dài dòng để miêu tả chiếc áo",
        "Nói một chuyện không liên quan trong cảnh",
        "Đặt cách xưng hô trang trọng cạnh việc chưa thanh toán, làm lộ sự trái khoáy",
        "Kể lại một sự việc xảy ra nhiều năm trước"
      ],
      "answer": 2,
      "explanation": "Cách gọi ngài va chạm với chi tiết hóa đơn chưa trả, khiến thói háo danh bị phơi bày.",
      "refs": []
    },
    {
      "type": "Đọc hiểu truyện",
      "kind": "written",
      "level": "Vận dụng",
      "question": "Nếu diễn vai người chủ, em sẽ chọn cử chỉ và giọng nói nào ở hai lượt lời? Vì sao?",
      "options": [],
      "answer": true,
      "model": "Lượt đầu có thể ưỡn ngực, soi gương và nói giọng tự mãn. Lượt sau hạ giọng, tránh ánh mắt người giúp việc, đổi sang thái độ lúng túng. Sự thay đổi làm rõ khoảng cách giữa vẻ ngoài và thực chất, tăng hiệu quả hài kịch.",
      "criteria": [
        "Nêu lựa chọn diễn xuất ở hai lượt",
        "Giải thích sự tương phản",
        "Liên hệ tiếng cười"
      ],
      "explanation": "Đối chiếu theo các tiêu chí; chấp nhận cách diễn đạt có căn cứ khác.",
      "refs": []
    }
  ],
  "g8-ca-dao": [
    {
      "type": "Đọc hiểu thơ",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Mâu thuẫn nào tạo nên sắc thái trào phúng trong bài?",
      "options": [
        "Mèo vốn săn chuột nhưng lại hỏi thăm như thể quan tâm chuột",
        "Chuột và mèo cùng đi chợ đường xa",
        "Mèo trèo cây vì muốn tìm cau để mua",
        "Chuột không biết đường về nhà"
      ],
      "answer": 0,
      "explanation": "Quan hệ đối nghịch vốn có giữa mèo và chuột khiến lời hỏi thăm trở nên đáng ngờ; lời đáp tạo tiếng cười mỉa mai.",
      "refs": []
    },
    {
      "type": "Nghĩa hàm ẩn",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Lời đáp về việc mua mắm muối giỗ cha con mèo có thể ngầm bộc lộ thái độ gì?",
      "options": [
        "Thật lòng biết ơn sự quan tâm của mèo",
        "Mỉa mai, giễu lại lời hỏi thăm có vẻ thân thiện",
        "Xin mèo chỉ đường đi chợ",
        "Hẹn mèo cùng mua thức ăn"
      ],
      "answer": 1,
      "explanation": "Căn cứ vào quan hệ mèo – chuột và sự trái khoáy của lời đáp, có thể nhận ra sắc thái giễu nhại thay vì lời cảm ơn.",
      "refs": []
    },
    {
      "type": "Đọc hiểu thơ",
      "kind": "written",
      "level": "Vận dụng",
      "question": "Giải thích vai trò của hình thức đối đáp đối với tiếng cười trong bài ca dao.",
      "options": [],
      "answer": true,
      "model": "Lời hỏi của mèo nghe có vẻ thân thiện, trong khi mèo vốn là loài săn chuột. Lời đáp đưa ra chuyện mua đồ giỗ cha mèo, bất ngờ đảo lại thái độ ban đầu. Sự tương phản giữa quan hệ thực tế và cách nói ngoài mặt làm tiếng cười mỉa mai bật lên, gợi sự phê phán thái độ giả tạo.",
      "criteria": [
        "Chỉ ra hai lượt đối đáp",
        "Giải thích căn cứ mỉa mai",
        "Nêu tác dụng"
      ],
      "explanation": "Đối chiếu theo các tiêu chí; chấp nhận cách diễn đạt có căn cứ khác.",
      "refs": []
    }
  ],
  "g8-tieng-viet": [
    {
      "type": "Từ Hán Việt",
      "kind": "match",
      "level": "Thông hiểu",
      "question": "Ghép các yếu tố gian đồng âm với nghĩa phù hợp.",
      "rows": [
        "Gian trong gian lận",
        "Gian trong trung gian",
        "Gian trong gian khổ"
      ],
      "options": [
        "Khó khăn, vất vả",
        "Ở giữa",
        "Dối trá"
      ],
      "answer": [
        2,
        1,
        0
      ],
      "explanation": "Các yếu tố gian đồng âm nhưng khác nghĩa: gian lận là dối trá, trung gian là ở giữa, gian khổ là khó khăn.",
      "refs": []
    },
    {
      "type": "Từ Hán Việt",
      "kind": "match",
      "level": "Thông hiểu",
      "question": "Ghép thành ngữ với cách hiểu phù hợp.",
      "rows": [
        "Độc nhất vô nhị",
        "Đồng sàng dị mộng",
        "Vô tiền khoáng hậu",
        "Chúng khẩu đồng từ"
      ],
      "options": [
        "Nhiều người cùng nói một lời hoặc ý kiến",
        "Chỉ có một, không có thứ hai",
        "Trước chưa từng có, sau khó có lại",
        "Cùng ở một chỗ hoặc làm chung nhưng có ý định khác nhau"
      ],
      "answer": [
        1,
        3,
        2,
        0
      ],
      "explanation": "Cần hiểu nghĩa quy ước của cả thành ngữ, không chỉ dịch từng tiếng.",
      "refs": []
    },
    {
      "type": "Từ Hán Việt",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Trong cuộc thảo luận, các bạn tôn trọng khác biệt và cố giữ hòa khí. Thành ngữ nào phù hợp nhất?",
      "options": [
        "Đồng sàng dị mộng",
        "Dĩ hòa vi quý",
        "Độc nhất vô nhị",
        "Vô tiền khoáng hậu"
      ],
      "answer": 1,
      "explanation": "Dĩ hòa vi quý coi sự hòa thuận là điều đáng quý; cần dùng đúng ngữ cảnh, không đồng nghĩa với bỏ qua sai trái.",
      "refs": []
    },
    {
      "type": "Từ Hán Việt",
      "kind": "written",
      "level": "Vận dụng",
      "question": "Đặt câu với “độc nhất vô nhị” và “đồng sàng dị mộng”; giải thích nghĩa hai thành ngữ.",
      "options": [],
      "answer": true,
      "model": "Chiếc đồng hồ thủ công ấy là món đồ độc nhất vô nhị. Hai người cùng mở cửa hàng nhưng một người muốn kinh doanh lâu dài, người kia chỉ muốn kiếm lời rồi rút lui: họ đồng sàng dị mộng. Thành ngữ thứ nhất nhấn mạnh tính duy nhất; thành ngữ thứ hai chỉ cùng làm chung nhưng khác ý định.",
      "criteria": [
        "Hai câu hoàn chỉnh",
        "Giải nghĩa đúng cả hai",
        "Ngữ cảnh cho thấy đúng nghĩa"
      ],
      "explanation": "Đối chiếu theo các tiêu chí; chấp nhận cách diễn đạt có căn cứ khác.",
      "refs": []
    },
    {
      "type": "Văn Ngữ – Thực hành tiếng Việt",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Trong báo cáo trang trọng về người lính mất khi làm nhiệm vụ, từ nào phù hợp nhất?",
      "options": [
        "Chết",
        "Mất",
        "Hi sinh",
        "Qua đời"
      ],
      "answer": 2,
      "explanation": "Hi sinh có sắc thái trang trọng, tôn vinh sự cống hiến trong hoàn cảnh này. Qua đời thường trung hòa, lịch sự khi nói về cái chết.",
      "refs": []
    },
    {
      "type": "Văn Ngữ – Thực hành tiếng Việt",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Một bạn viết “Cậu ấy cao lêu nghêu” trong bản nhận xét chính thức. Cách sửa nào trung tính nhất?",
      "options": [
        "Cậu ấy cao",
        "Cậu ấy cao kều",
        "Cậu ấy cao ngất ngưởng",
        "Cậu ấy lênh khênh"
      ],
      "answer": 0,
      "explanation": "Cao nêu đặc điểm chiều cao tương đối trung tính; lêu nghêu, lênh khênh và cao kều có sắc thái đánh giá hoặc gợi dáng thiếu cân đối.",
      "refs": []
    },
    {
      "type": "Văn Ngữ – Thực hành tiếng Việt",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Cặp từ “chậm rãi” và “chậm chạp” khác nhau chủ yếu về điều gì?",
      "options": [
        "Chỉ khác nhau về số lượng âm tiết",
        "Chậm rãi thường gợi sự từ tốn; chậm chạp thường gợi sự thiếu nhanh nhẹn",
        "Chậm chạp luôn là lời khen còn chậm rãi luôn là lời chê",
        "Hai từ trái nghĩa về tốc độ"
      ],
      "answer": 1,
      "explanation": "Cả hai gợi tốc độ chậm nhưng khác sắc thái đánh giá; cần lựa chọn theo hoàn cảnh.",
      "refs": []
    },
    {
      "type": "Văn Ngữ – Thực hành tiếng Việt",
      "kind": "written",
      "level": "Vận dụng",
      "question": "Thay “mấy đứa nhỏ” bằng một cách gọi phù hợp trong thông báo của nhà trường và giải thích sự thay đổi sắc thái.",
      "options": [],
      "answer": true,
      "model": "Có thể viết “các em học sinh”. Cách gọi này vừa thể hiện sự tôn trọng, vừa phù hợp với đối tượng và văn bản thông báo chính thức. “Mấy đứa nhỏ” mang sắc thái khẩu ngữ, có thể phù hợp trong giao tiếp thân mật hơn.",
      "criteria": [
        "Đề xuất cách gọi phù hợp",
        "Giải thích khác biệt sắc thái và ngữ cảnh"
      ],
      "explanation": "Đối chiếu theo các tiêu chí; chấp nhận cách diễn đạt có căn cứ khác.",
      "refs": []
    },
    {
      "type": "Văn Ngữ – Thực hành tiếng Việt",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Trong câu “Ai lại chế giễu bạn chỉ vì bạn trả lời sai?”, người nói chủ yếu muốn làm gì?",
      "options": [
        "Hỏi tên người đã chế giễu",
        "Yêu cầu kể đầy đủ sự việc",
        "Phê phán hành động chế giễu bạn",
        "Hỏi số lượng câu trả lời sai"
      ],
      "answer": 2,
      "explanation": "Đây là câu hỏi tu từ: hình thức hỏi nhưng dùng để bộc lộ sự phản đối, không chủ yếu tìm danh tính.",
      "refs": []
    },
    {
      "type": "Văn Ngữ – Thực hành tiếng Việt",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Cặp câu nào gồm một câu hỏi thông thường và một câu hỏi tu từ theo thứ tự đó?",
      "options": [
        "“Mấy giờ lớp bắt đầu?” (hỏi lịch) / “Ai mà chẳng muốn được tôn trọng?” (khẳng định)",
        "“Ai mà chẳng muốn được tôn trọng?” (khẳng định) / “Mấy giờ lớp bắt đầu?” (hỏi lịch)",
        "“Bạn đi đâu?” (hỏi đường đi) / “Bạn học lớp nào?” (hỏi thông tin)",
        "“Sao có thể bỏ mặc bạn như thế?” (phản đối) / “Ai mà chẳng có lúc sai?” (khẳng định)"
      ],
      "answer": 0,
      "explanation": "Câu hỏi thông thường nhằm nhận thông tin; câu hỏi tu từ dùng hình thức hỏi để khẳng định, phủ định hoặc bộc lộ thái độ.",
      "refs": []
    },
    {
      "type": "Văn Ngữ – Thực hành tiếng Việt",
      "kind": "written",
      "level": "Vận dụng",
      "question": "Chuyển câu “Chúng ta không nên khoe khoang” thành câu hỏi tu từ. So sánh hiệu quả của hai cách diễn đạt.",
      "options": [],
      "answer": true,
      "model": "Có thể viết: “Chúng ta có cần phải khoe khoang như thế không?” trong ngữ cảnh góp ý. Câu kể nêu thẳng lời khuyên; câu hỏi tu từ gợi người nghe tự suy xét, có thể làm lời góp ý nhẹ hoặc nhấn mạnh sự phản đối tùy giọng điệu.",
      "criteria": [
        "Giữ ý khuyên",
        "Câu hỏi có chức năng tu từ",
        "So sánh hiệu quả trong ngữ cảnh"
      ],
      "explanation": "Đối chiếu theo các tiêu chí; chấp nhận cách diễn đạt có căn cứ khác.",
      "refs": []
    },
    {
      "type": "Nghĩa hàm ẩn",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Trong hai tình huống: (1) bạn hỏi lịch học, em nói “Mai mình bận”; (2) bạn mời đi chơi ngày mai, em cũng nói như vậy. Nhận định nào đúng?",
      "options": [
        "Hai tình huống luôn có cùng một hàm ý từ chối",
        "Ở cả hai, câu chỉ được hiểu theo nghĩa tường minh",
        "Trong tình huống 2, lời nói có thể hàm ý từ chối lời mời; tình huống 1 cần xét câu hỏi cụ thể",
        "Trong tình huống 1, lời nói chắc chắn hàm ý rủ bạn đi chơi"
      ],
      "answer": 2,
      "explanation": "Nghĩa hàm ẩn có thể phụ thuộc vào mục đích và hoàn cảnh giao tiếp. Không thể mặc định một lời nói luôn mang cùng hàm ý.",
      "refs": []
    },
    {
      "type": "Nghĩa hàm ẩn",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Câu “Lan lại quên mang vở” cho phép suy ra điều nào từ chính từ “lại”?",
      "options": [
        "Lan chưa từng quên vở",
        "Lan từng quên mang vở trước đó",
        "Lan cố tình giấu vở của bạn",
        "Lan không có quyển vở nào"
      ],
      "answer": 1,
      "explanation": "Từ lại báo hiệu sự việc lặp lại, nên có thể suy ra Lan đã từng quên mang vở. Đây là nghĩa hàm ẩn có căn cứ từ từ ngữ.",
      "refs": []
    },
    {
      "type": "Nghĩa hàm ẩn",
      "kind": "written",
      "level": "Vận dụng",
      "question": "Một bạn định mở nhạc lớn trong giờ tự học, em nói “Mọi người đang đọc bài đấy.” Xác định nghĩa tường minh, hàm ẩn và căn cứ.",
      "options": [],
      "answer": true,
      "model": "Nghĩa tường minh là mọi người đang đọc bài. Trong hoàn cảnh bạn định mở nhạc lớn, lời nói có thể hàm ý đề nghị bạn giữ yên lặng hoặc giảm âm lượng. Căn cứ là việc đọc bài cần sự tập trung và thời điểm em nói câu ấy.",
      "criteria": [
        "Nêu thông tin trực tiếp",
        "Nêu hàm ý phù hợp",
        "Giải thích bằng tình huống"
      ],
      "explanation": "Đối chiếu theo các tiêu chí; chấp nhận cách diễn đạt có căn cứ khác.",
      "refs": []
    }
  ],
  "g8-viet": [
    {
      "type": "Văn Bút – Kĩ năng viết",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Với đề phân tích một bài thơ trào phúng, luận điểm nào đủ cụ thể để triển khai?",
      "options": [
        "Bài thơ rất hay và đáng đọc",
        "Tác giả là một nhà thơ nổi tiếng",
        "Hình ảnh tương phản trong bài làm nổi bật đối tượng bị châm biếm",
        "Bài thơ có nhiều từ ngữ và nhiều câu"
      ],
      "answer": 2,
      "explanation": "Luận điểm cần gắn đặc sắc nghệ thuật với nội dung, có khả năng chứng minh bằng dẫn chứng.",
      "refs": []
    },
    {
      "type": "Văn Bút – Kĩ năng viết",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Sau khi trích dẫn hai câu thơ, bước tiếp theo nên làm gì?",
      "options": [
        "Giải thích hình ảnh, phân tích cách diễn đạt và liên hệ chủ đề",
        "Lặp lại nguyên văn hai câu thơ để tăng độ dài",
        "Chuyển sang kể tiểu sử tác giả thật chi tiết",
        "Nêu toàn bộ các biện pháp tu từ đã học dù không xuất hiện"
      ],
      "answer": 0,
      "explanation": "Dẫn chứng cần được phân tích để làm rõ luận điểm; không chỉ liệt kê hoặc chép thơ.",
      "refs": []
    },
    {
      "type": "Văn Bút – Kĩ năng viết",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Trong bài nghị luận về thói khoe khoang, bằng chứng nào phù hợp nhất?",
      "options": [
        "Một nhận xét chung rằng ai cũng có lúc khoe",
        "Một tình huống có thật hoặc ví dụ minh họa rõ cho hậu quả của việc khoe quá mức",
        "Một câu nói nổi tiếng nhưng chưa xác định nguồn",
        "Một thống kê không rõ xuất xứ về số người giàu"
      ],
      "answer": 1,
      "explanation": "Bằng chứng phải có liên quan, đáng tin; tình huống giả định cần ghi rõ là ví dụ minh họa, không giả làm sự kiện thật.",
      "refs": []
    },
    {
      "type": "Văn Bút – Kĩ năng viết",
      "kind": "written",
      "level": "Vận dụng",
      "question": "Lập dàn ý thân bài cho đề: Suy nghĩ về thói thiếu chính kiến của học sinh.",
      "options": [],
      "answer": true,
      "model": "Giải thích: thiếu chính kiến là không có hoặc không bảo vệ quan điểm dựa trên căn cứ. Thực trạng: dễ làm theo số đông, thay đổi ý kiến theo lời người khác. Nguyên nhân: thiếu kiến thức, ngại bị phản đối. Hậu quả: dễ quyết định sai, khó chịu trách nhiệm. Phản đề: lắng nghe và đổi ý khi có lí lẽ là cần thiết. Giải pháp: tìm hiểu thông tin, tự cân nhắc, trao đổi bằng lí lẽ và chịu trách nhiệm về lựa chọn.",
      "criteria": [
        "Có các luận điểm rõ ràng",
        "Phân biệt thiếu chính kiến và tiếp thu góp ý",
        "Nêu giải pháp khả thi"
      ],
      "explanation": "Đối chiếu theo các tiêu chí; chấp nhận cách diễn đạt có căn cứ khác.",
      "refs": []
    },
    {
      "type": "Văn Bút – Kĩ năng viết",
      "kind": "written",
      "level": "Vận dụng",
      "question": "Viết đoạn 5–7 câu triển khai luận điểm: Tiếng cười trong Treo biển phê phán thói thiếu chính kiến.",
      "options": [],
      "answer": true,
      "model": "Chủ hàng trong Treo biển là đối tượng của tiếng cười phê phán. Mỗi khi có người chê một phần nội dung tấm biển, ông lại bỏ đi phần ấy. Tình huống được lặp lại nhiều lần, khiến mức độ nhượng bộ tăng dần. Đến cuối truyện, chủ hàng cất luôn tấm biển, làm mất chức năng thông báo ban đầu. Chi tiết kết thúc bất ngờ cho thấy hậu quả phi lí của việc tiếp nhận góp ý thiếu suy xét. Qua đó, truyện nhắc người đọc cần lắng nghe có chọn lọc và giữ quan điểm có căn cứ.",
      "criteria": [
        "Có câu chủ đề",
        "Dẫn chi tiết và phân tích thủ pháp",
        "Khái quát ý nghĩa, không kể lại đơn thuần"
      ],
      "explanation": "Đối chiếu theo các tiêu chí; chấp nhận cách diễn đạt có căn cứ khác.",
      "refs": []
    }
  ],
  "tam-dai": [
    {
      "type": "Đọc hiểu truyện",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Chi tiết gieo quẻ trước Thổ Công có vai trò gì trong diễn biến?",
      "options": [
        "Cho thấy thầy đã xác minh nghĩa chữ bằng cách đáng tin",
        "Là bước trung gian khiến thầy thêm tự tin vào cái sai",
        "Giải thích tại sao học trò đã biết chữ kê từ trước",
        "Chứng minh người cha chọn thầy vì mê tín"
      ],
      "answer": 1,
      "explanation": "Gieo quẻ không xác minh được chữ nhưng khiến thầy tự tin dạy to hơn; chi tiết chuẩn bị cho việc sai sót bị phát hiện.",
      "refs": []
    }
  ],
  "khoe-cua": [
    {
      "type": "Đọc hiểu truyện",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Nếu xác định chủ đề truyện, cách nêu nào đầy đủ nhất?",
      "options": [
        "Cuộc gặp giữa hai người trên đường làng",
        "Cách tìm gia súc bị lạc trong ngày cưới",
        "Phê phán thói khoe của khiến cách giao tiếp trở nên lố bịch",
        "Tầm quan trọng của áo mới trong giao tiếp"
      ],
      "answer": 2,
      "explanation": "Chủ đề thể hiện vấn đề và thái độ của truyện, không chỉ tóm tắt sự việc hoặc đề tài.",
      "refs": []
    }
  ],
  "tu-trao": [
    {
      "type": "Đọc hiểu thơ",
      "kind": "single",
      "level": "Thông hiểu",
      "question": "Nhận xét nào phân biệt hợp lí giọng hài hước trong bài tự trào với giọng đả kích?",
      "options": [
        "Giọng hài hước ở đây đùa giễu bản thân, còn đả kích thường bộc lộ sự phủ nhận gay gắt đối tượng",
        "Hài hước luôn dùng lời lẽ gay gắt hơn đả kích",
        "Đả kích chỉ dùng khi người viết tự miêu tả bản thân",
        "Hài hước và đả kích chỉ khác nhau ở thể thơ"
      ],
      "answer": 0,
      "explanation": "Bài tự trào dùng tiếng cười tự giễu, có thể pha day dứt. Đả kích thường phê phán mạnh mẽ, quyết liệt; sắc thái có thể phối hợp.",
      "refs": []
    }
  ]
};
const get=id=>window.BANK.find(b=>b.id===id&&b.grade===8);
for(const e of edits){const q=get(e.id)?.qs[e.i];if(!q||q.question!==e.old){console.warn("Bỏ qua chỉnh sửa không khớp",e.id,e.i);continue}Object.assign(q,e.fields)}
for(const b of units){if(get(b.id))continue;window.BANK.push(b)}
for(const [id,qs] of Object.entries(additions)){const b=get(id);if(!b){console.warn("Thiếu học liệu",id);continue;}for(const q of qs){if(q.type==="Văn Ngữ – Thực hành tiếng Việt")q.type=VN7;b.qs.push(q)}}
})();
