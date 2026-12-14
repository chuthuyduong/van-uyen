// Học liệu Văn Bút Lớp 8. Dữ liệu tách khỏi giao diện.
const WRITING_DATA = {
  "sources": {
    "ai": {
      "citation": "Tạp chí Khoa học Trường Đại học Mở Hà Nội, 2026",
      "fact": "Khảo sát 1.015 sinh viên tại 13 trường đại học, 50,64% người tham gia tự nhận có sự phụ thuộc vào AI.",
      "url": "https://jshou.edu.vn/houjs/article/download/1422/1179",
      "use": "Dùng để bàn về nguy cơ phụ thuộc vào công cụ. Đây là khảo sát sinh viên; không dùng để kết luận học sinh lười nhác hay quy kết nguyên nhân."
    },
    "hien": {
      "citation": "Báo Hà Tĩnh, 21/01/2025",
      "fact": "một nữ sinh, học sinh THPT Chuyên Hà Tĩnh, đạt giải Nhất quốc gia môn Địa lí trong hai năm liên tiếp.",
      "url": "https://baohatinh.vn/thanh-tich-an-tuong-cua-doi-tuyen-hoc-sinh-gioi-quoc-gia-mon-dia-ly-post281477.html",
      "use": "Nêu sự bền bỉ, nỗ lực duy trì thành tích; không xem giải thưởng là thước đo duy nhất của sự chăm chỉ."
    },
    "tin-gia": {
      "citation": "Bộ Công an, 31/10/2024",
      "fact": "Một thiếu niên tại Phan Rang – Tháp Chàm bị tài khoản lạ dụ đăng tin chưa kiểm chứng, gây hoang mang. Công an xác minh tin là giả.",
      "url": "https://bocongan.gov.vn/bai-viet/can-trong-khi-dang-tai-thong-tin-tren-mang-xa-hoi-d22-t42081",
      "use": "Minh họa hậu quả của việc tiếp nhận, chia sẻ thông tin mà thiếu kiểm chứng. Không công bố danh tính trẻ em."
    },
    "tranh-bien": {
      "citation": "Báo Sài Gòn Giải Phóng, 02/12/2026",
      "fact": "một nữ sinh, học sinh lớp 9 ở TP.HCM, giành huy chương vàng tranh biện đồng đội và huy chương bạc tranh biện cá nhân tại vòng chung kết quốc tế World Scholar’s Cup.",
      "url": "https://www.sggp.org.vn/nu-sinh-lop-9-tphcm-gianh-2-hcv-tranh-bien-tieng-anh-the-gioi-tai-my-post884777.html",
      "use": "Dùng minh họa việc rèn kĩ năng trình bày và bảo vệ luận điểm với lí lẽ. Thành tích không đủ để kết luận mọi đặc điểm tính cách của cá nhân."
    },
    "hung": {
      "citation": "VOV, 2025",
      "fact": "Nguyễn Việt Hưng, học sinh THPT chuyên Chu Văn An, đạt thủ khoa toàn quốc hai tổ hợp A01 và D01, tự học và không học thêm bên ngoài.",
      "url": "https://vov.vn/xa-hoi/thu-khoa-kep-o-ha-noi-dap-xe-10-km-den-truong-moi-ngay-khong-hoc-them-post1215089.vov",
      "use": "Minh họa năng lực tự học và tinh thần vượt khó; không phủ nhận việc tìm sự trợ giúp phù hợp."
    },
    "giao-thong": {
      "citation": "Báo Chính phủ, 22/09/2026",
      "fact": "Trong tám tháng đầu năm 2026, Công an TP.HCM phát hiện, xử lý 7.580 trường hợp học sinh, sinh viên vi phạm giao thông, gồm 2.022 trường hợp không đội mũ bảo hiểm; ghi nhận 39 vụ tai nạn liên quan học sinh, sinh viên.",
      "url": "https://tphcm.baochinhphu.vn/bao-dam-an-toan-cho-hoc-sinh-tren-duong-den-truong-101260922104010671.htm",
      "use": "Dùng số trường hợp, không diễn đạt thành số người hoặc tỷ lệ. Không suy ra mọi tai nạn đều do vi phạm hoặc mọi học sinh đều thiếu trách nhiệm."
    },
    "tra-tien": {
      "citation": "VTV, 24/11/2025",
      "fact": "Hai học sinh lớp 8 ở Lâm Đồng mang hơn 2,3 triệu đồng nhặt được đến công an để tìm người đánh rơi.",
      "url": "https://vtv.vn/nhat-duoc-tien-tren-duong-hai-hoc-sinh-nho-cong-an-tim-nguoi-danh-roi-100251124162635005.htm",
      "use": "Minh họa trách nhiệm với người khác và lòng trung thực qua hành động vừa sức."
    },
    "dien-thoai": {
      "citation": "Tạp chí Khoa học Trường Đại học Sư phạm Hà Nội, 2023",
      "fact": "Nghiên cứu của Nguyễn Thị Ngọc Bé, Tạ Thị Thúy và Nguyễn Thị Phượng trên 437 học sinh THPT tại Nghệ An ghi nhận tương quan thuận giữa mức độ nghiện điện thoại thông minh, cô đơn và trì hoãn học tập.",
      "url": "https://vjol.info.vn/DHSP-GD/vi/article/view/84158/",
      "use": "Nghiên cứu cắt ngang chỉ cho thấy mối liên hệ, không khẳng định điện thoại là nguyên nhân trực tiếp của trì hoãn."
    },
    "phuc": {
      "citation": "Báo Huế ngày nay, 02/08/2025",
      "fact": "Trần Gia Phúc, học sinh THPT chuyên Quốc Học – Huế, duy trì việc học đều đặn và trở thành thủ khoa khối B00 của TP. Huế với 29,25 điểm trong kì thi tốt nghiệp THPT 2025.",
      "url": "https://huengaynay.vn/giao-duc/hoc-deu-moi-ngay-de-thanh-thu-khoa-156332.html",
      "use": "Minh họa việc chia đều thời gian và tích lũy kiến thức mỗi ngày."
    },
    "bao-luc": {
      "citation": "VTV, 12/04/2025",
      "fact": "VTV đưa tin vụ bạo lực học đường tại TP Thủ Đức, trong đó một số người chứng kiến cười đùa và quay clip.",
      "url": "https://vtv.vn/xa-hoi/cong-an-vao-cuoc-xac-minh-clip-nu-sinh-bi-danh-hoi-dong-o-tp-ho-chi-minh-20250412061225477.htm",
      "use": "Minh họa hành vi thiếu đồng cảm. Khi chứng kiến bạo lực, tìm sự hỗ trợ của người lớn, không phát tán clip, không tự đặt mình vào nguy hiểm."
    },
    "vinh": {
      "citation": "VTV, 28/03/2025",
      "fact": "Một nữ sinh lớp 11 tại thành phố Vinh phải điều trị ở bệnh viện sau vụ bạo lực học đường.",
      "url": "https://vtv.vn/xa-hoi/nghe-an-nu-sinh-lop-11-bi-danh-hoi-dong-dan-toi-chan-thuong-vung-mat-20250327215659435.htm",
      "use": "Minh họa hậu quả của bạo lực học đường; không suy diễn về động cơ của người chứng kiến."
    },
    "tu-thien": {
      "citation": "Tuổi Trẻ, 17/11/2025",
      "fact": "Học sinh, giáo viên và phụ huynh Trường Đức Trí tại Đà Nẵng tổ chức văn nghệ gây quỹ 140 triệu đồng ủng hộ đồng bào vùng lũ.",
      "url": "https://tuoitre.vn/co-tro-gay-quy-nho-bao-tuoi-tre-gui-dong-bao-vung-lu-20251117113454253.htm",
      "use": "Minh họa tinh thần cộng đồng, biến sự đồng cảm thành hành động thực tế."
    },
    "rac-truong": {
      "citation": "Trường THCS Trương Định, 19/09/2025",
      "fact": "Học sinh THCS Trương Định hưởng ứng hoạt động đổi rác tái chế lấy cây xanh và sữa trong chương trình Ngày Chủ nhật xanh.",
      "url": "https://c2tdinh.pgdninhhoa.edu.vn/tin-tuc-su-kien/hoc-sinh-thcs-truong-dinh-huong-ung-mo-hinh-doi-rac-thai-tai-che-lay-cay-xanh-va-sua-.html",
      "use": "Minh họa phân loại và thu gom rác tái chế bằng hành động phù hợp lứa tuổi."
    },
    "rac-than-thien": {
      "citation": "Báo Chính phủ, 23/06/2025",
      "fact": "Mô hình Nhà phân loại rác thân thiện được triển khai để giúp thiếu nhi Hà Nội rèn thói quen bảo vệ môi trường và lan tỏa tới cộng đồng.",
      "url": "https://thanglong.baochinhphu.vn/nha-phan-loai-rac-than-thien-gop-phan-bao-ve-moi-truong-103250623155210249.htm",
      "use": "Dùng minh họa việc xây dựng thói quen cá nhân thông qua mô hình tập thể."
    },
    "bien-dao": {
      "citation": "Quân đội nhân dân, 06/09/2025",
      "fact": "Triển lãm tư liệu, hình ảnh về biển đảo được tổ chức tại Trường THPT Hoàng Hoa Thám, Đà Nẵng, với hoạt động tham quan và giới thiệu tư liệu.",
      "url": "https://www.qdnd.vn/van-hoa/doi-song/trien-lam-tu-lieu-hinh-anh-ve-chu-quyen-bien-dao-nam-2025-845093",
      "use": "Minh họa tìm hiểu lịch sử và chủ quyền bằng tư liệu, bồi dưỡng nhận thức về đất nước."
    },
    "pac-bo": {
      "citation": "Nhân Dân, 2025",
      "fact": "Thiếu nhi huyện Hà Quảng tham gia lễ dâng hương và xem triển lãm về chủ quyền Tổ quốc tại Khu di tích Pác Bó.",
      "url": "https://nhandan.vn/cao-bang-thieu-nhi-ha-quang-xuc-dong-truoc-trien-lam-ve-chu-quyen-to-quoc-post865315.html",
      "use": "Minh họa hoạt động giáo dục truyền thống, lòng biết ơn và sự quan tâm đến lịch sử."
    }
  },
  "topics": [
    {
      "id": "luoi-nhac",
      "group": "negative",
      "title": "Thói lười nhác",
      "prompt": "Viết bài văn nghị luận về thói lười nhác của một bộ phận giới trẻ hiện nay.",
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn dắt từ câu tục ngữ “Có công mài sắt, có ngày nên kim”.",
            "Giới thiệu vấn đề: thói lười nhác của một bộ phận giới trẻ hiện nay.",
            "Nêu thái độ: phê phán và khẳng định sự cần thiết phải khắc phục thói xấu này."
          ],
          "model": "Tục ngữ “Có công mài sắt, có ngày nên kim” gửi gắm bài học về giá trị của sự chuyên cần. Tuổi trẻ có nhiều cơ hội để học hỏi và trưởng thành, song một bộ phận bạn trẻ dễ bỏ cuộc trước khó khăn, quen chọn việc nhẹ nhàng và né tránh nỗ lực. Thói lười nhác rất đáng phê phán vì nó làm mai một năng lực của mỗi người."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Lười nhác là thái độ ngại học tập, lao động, rèn luyện, không muốn bỏ công sức dù có khả năng và điều kiện thực hiện nhiệm vụ.",
            "Biểu hiện cốt lõi: ngại khó, ngại cố gắng, tìm cách làm qua loa hoặc né tránh việc cần làm."
          ],
          "model": "Lười nhác là thái độ ngại bỏ công sức để học tập, lao động hoặc rèn luyện dù có khả năng thực hiện. Thói xấu này bộc lộ qua việc né tránh nhiệm vụ, làm cho có hoặc sớm bỏ cuộc khi gặp khó khăn. Một người có thể cần nghỉ ngơi sau khi làm việc vất vả, nhưng sự lười nhác hình thành khi việc né tránh cố gắng trở thành thói quen."
        },
        {
          "heading": "Thực trạng",
          "ideas": [
            "Trong học tập: ngại đọc sách, không chịu luyện tập, làm bài qua loa hoặc sao chép bài để khỏi phải tự suy nghĩ.",
            "Trong gia đình: ngại làm việc nhà dù có khả năng, chỉ làm khi được thúc giục.",
            "Trong lao động: lựa chọn việc dễ, né tránh nhiệm vụ đòi hỏi nỗ lực, ngại rèn luyện kĩ năng.",
            "Bằng chứng tham khảo: khảo sát sinh viên của Tạp chí Khoa học Trường Đại học Mở Hà Nội (2026) ghi nhận 50,64% tự nhận phụ thuộc vào AI. Điều này gợi nguy cơ phụ thuộc công cụ, không phải số liệu về sự lười nhác."
          ],
          "model": "Trong học tập, có bạn ngại đọc sách, gặp bài khó liền tìm đáp án để chép, học thuộc qua loa mà chẳng chịu tìm hiểu. Trong gia đình, có người đã đủ lớn nhưng vẫn ngại quét nhà, rửa bát. Một khảo sát đăng trên Tạp chí Khoa học Trường Đại học Mở Hà Nội năm 2026 với 1.015 sinh viên ghi nhận 50,64% người tham gia thừa nhận phụ thuộc vào AI. Kết quả ấy gợi nhắc nguy cơ lệ thuộc công cụ; khi người học dùng AI để làm thay vì tự suy nghĩ, cơ hội rèn luyện sẽ bị thu hẹp."
        },
        {
          "heading": "Nguyên nhân",
          "ideas": [
            "Chủ quan: thiếu động lực và mục tiêu, ham hưởng thụ, ngại nỗ lực, chưa nhận thức giá trị của lao động và học tập.",
            "Khách quan: sự nuông chiều hoặc làm thay của gia đình, trò chơi, mạng xã hội dễ thu hút sự chú ý, môi trường chưa khuyến khích tinh thần cố gắng.",
            "Các yếu tố trên có thể khiến người trẻ lựa chọn sự thoải mái trước mắt thay vì rèn luyện lâu dài."
          ],
          "model": "Thói lười nhác trước hết xuất phát từ việc thiếu mục tiêu và ý thức tự rèn luyện. Khi chưa hiểu ý nghĩa của việc mình làm, người trẻ dễ chọn niềm vui trước mắt thay cho những nhiệm vụ đòi hỏi tính kiên trì. Sự nuông chiều của gia đình, môi trường thiếu khuyến khích nỗ lực và những hình thức giải trí hấp dẫn cũng có thể khiến thói quen ấy ngày càng khó sửa."
        },
        {
          "heading": "Hậu quả",
          "ideas": [
            "Bản thân: kiến thức và kĩ năng không được tích lũy, kết quả học tập hoặc lao động giảm sút, khó vượt qua thử thách và mất cơ hội tiến bộ.",
            "Gia đình: người thân phải nhắc nhở, gánh thêm công việc.",
            "Tập thể: giảm năng suất chung, gây mất lòng tin.",
            "Phân tích: mỗi lần né tránh nhiệm vụ là một lần bỏ lỡ cơ hội rèn luyện; thói quen ấy làm giảm năng lực và uy tín."
          ],
          "model": "Mỗi lần né tránh một bài tập khó, ta bỏ lỡ một cơ hội củng cố kiến thức. Mỗi lần đùn đẩy việc nhà, ta đặt thêm gánh nặng lên vai người thân. Nếu kéo dài, sự lười nhác khiến kiến thức hổng dần, kĩ năng chậm phát triển và khả năng vượt qua thử thách suy giảm. Trong tập thể, người thường xuyên làm việc qua loa cũng khó nhận được sự tin tưởng của bạn bè và đồng nghiệp."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Bên cạnh người lười nhác, nhiều bạn trẻ chăm chỉ, chịu khó học hỏi, nỗ lực vượt qua trở ngại.",
            "Lợi ích: tích lũy kiến thức, kĩ năng, nâng cao kết quả học tập, phát huy năng lực, nhận được sự tin tưởng và mở rộng cơ hội tương lai.",
            "Bằng chứng: Báo Hà Tĩnh (21/1/2025) ghi nhận một nữ sinh, học sinh Trường THPT Chuyên Hà Tĩnh, hai năm liên tiếp giành giải Nhất quốc gia môn Địa lí nhờ bền bỉ nỗ lực."
          ],
          "model": "Đáng quý biết bao khi vẫn có nhiều bạn trẻ chọn con đường bền bỉ phấn đấu. Theo Báo Hà Tĩnh ngày 21/1/2025, một nữ sinh, học sinh Trường THPT Chuyên Hà Tĩnh, đã nỗ lực giữ vững thành tích và hai năm liên tiếp giành giải Nhất học sinh giỏi quốc gia môn Địa lí. Từ câu chuyện của Hiền, có thể thấy sự chuyên cần giúp con người phát huy năng lực, tích lũy kinh nghiệm và tiến gần hơn đến mục tiêu tưởng chừng xa vời."
        },
        {
          "heading": "Giải pháp",
          "ideas": [
            "Bản thân: nhận thức giá trị của lao động và học tập, xác định mục tiêu tạo động lực, rèn thói quen cố gắng hằng ngày, kiên trì khi gặp việc khó, không làm qua loa.",
            "Gia đình: giao cho con những việc vừa sức, khuyến khích con tự thực hiện, ghi nhận sự tiến bộ thay vì làm thay.",
            "Nhà trường: tạo hoạt động học tập hấp dẫn, vừa sức, khuyến khích tinh thần vượt khó và biểu dương sự chăm chỉ.",
            "Liên hệ: tự giác học bài, luyện tập, hoàn thành công việc đến nơi đến chốn và giúp đỡ gia đình."
          ],
          "model": "Để khắc phục thói lười nhác, ta cần thực hiện những hành động cụ thể như đặt mục tiêu vừa sức, hoàn thành bài tập bằng khả năng của mình, luyện tập đều đặn và kiên trì khi gặp trở ngại. Cha mẹ nên giao việc phù hợp để con học cách lao động, thầy cô cần ghi nhận quá trình cố gắng của học sinh. Là học sinh, em sẽ tự chuẩn bị bài, chủ động chia sẻ việc nhà và tập làm đến nơi đến chốn những việc đã bắt đầu."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định lại tác hại của thói lười nhác.",
            "Rút ra bài học: rèn tính tự giác, trách nhiệm, chăm chỉ và kiên trì để phát triển bản thân."
          ],
          "model": "Tuổi trẻ trôi qua rất nhanh, còn những kiến thức và kĩ năng được vun đắp bằng sự chăm chỉ sẽ theo ta lâu dài. Mỗi người hãy quý trọng công sức lao động và bắt đầu rèn luyện từ những việc bình dị nhất hôm nay."
        }
      ],
      "sourceIds": [
        "ai",
        "hien"
      ],
      "grade": 8
    },
    {
      "id": "thieu-chinh-kien",
      "group": "negative",
      "title": "Thiếu chính kiến",
      "prompt": "Viết bài văn nghị luận về thiếu chính kiến của một bộ phận giới trẻ hiện nay.",
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn dắt từ câu ca dao “Dù ai nói ngả nói nghiêng / Lòng ta vẫn vững như kiềng ba chân”.",
            "Giới thiệu vấn đề: việc thiếu chính kiến của một bộ phận giới trẻ hiện nay.",
            "Nêu thái độ: phê phán sự a dua, thụ động và khẳng định cần rèn luyện bản lĩnh."
          ],
          "model": "Câu ca dao về chiếc kiềng ba chân gợi nhắc mỗi người về bản lĩnh trước những tác động của cuộc sống. Giữa nhiều luồng thông tin trong thời đại số, một bộ phận bạn trẻ dễ thuận theo đám đông mà thiếu sự suy xét độc lập. Thói quen thiếu chính kiến ấy đáng lo ngại và cần được khắc phục."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Chính kiến là quan điểm, lập trường riêng được hình thành qua suy nghĩ, tìm hiểu và đánh giá vấn đề.",
            "Thiếu chính kiến là không tự hình thành hoặc không dám bảo vệ quan điểm có căn cứ, dễ thay đổi lập trường theo sức ép của người khác."
          ],
          "model": "Chính kiến là quan điểm riêng được hình thành từ hiểu biết, suy nghĩ và những căn cứ hợp lí. Người thiếu chính kiến thường không tự xác định được lập trường hoặc dễ từ bỏ điều mình cho là đúng trước sức ép của người khác. Bản lĩnh còn thể hiện ở khả năng lắng nghe và điều chỉnh quan điểm khi nhận ra mình sai."
        },
        {
          "heading": "Thực trạng",
          "ideas": [
            "Trong học tập: đồng tình với ý kiến của bạn bè dù chưa suy xét, thay đổi câu trả lời chỉ vì số đông lựa chọn khác mình.",
            "Trong đời sống: dễ làm theo lời rủ rê trái với nhận thức của bản thân, lựa chọn theo mong muốn của người khác mà không cân nhắc.",
            "Trên mạng xã hội: a dua, vội phán xét và chia sẻ thông tin chưa kiểm chứng.",
            "Bằng chứng: Bộ Công an (31/10/2024) thông tin một thiếu niên ở Phan Rang - Tháp Chàm bị tài khoản lạ dụ đăng tin chưa kiểm chứng, gây hoang mang."
          ],
          "model": "Ở lớp học, có bạn thay đổi câu trả lời chỉ vì nhiều người chọn đáp án khác. Ngoài xã hội, có người nghe theo lời rủ rê mà chẳng cân nhắc đúng sai. Bộ Công an ngày 31/10/2024 thông tin về một thiếu niên tại Phan Rang - Tháp Chàm bị tài khoản lạ dụ đăng bài chưa kiểm chứng nhằm thu hút lượt tương tác, khiến dư luận hoang mang. Sự việc cho thấy việc tiếp nhận ý kiến thiếu suy xét có thể dẫn đến hành động gây hại cho cộng đồng."
        },
        {
          "heading": "Nguyên nhân",
          "ideas": [
            "Chủ quan: thiếu tự tin, kiến thức và kĩ năng đánh giá thông tin, sợ sai, sợ bị phản đối hoặc cô lập, mong được đám đông công nhận.",
            "Khách quan: người lớn áp đặt hoặc quyết định thay, thiếu cơ hội trao đổi, tranh luận, áp lực từ bạn bè và dư luận trên mạng xã hội.",
            "Những yếu tố này có thể khiến người trẻ dễ đồng thuận theo người khác mà chưa tự xác lập lập trường."
          ],
          "model": "Nỗi sợ bị chê cười, bị cô lập và mong muốn được bạn bè công nhận dễ khiến người trẻ ngại bày tỏ quan điểm. Vốn hiểu biết hạn chế cũng làm họ khó đánh giá thông tin. Khi người lớn thường xuyên áp đặt quyết định hoặc môi trường học tập ít tạo cơ hội trao đổi, các em càng thiếu điều kiện rèn luyện khả năng lập luận độc lập."
        },
        {
          "heading": "Hậu quả",
          "ideas": [
            "Bản thân: giảm sự tự tin, khó đưa ra quyết định độc lập, dễ bị lôi kéo vào hành vi sai trái và phải chịu hậu quả từ lựa chọn của mình.",
            "Các mối quan hệ: hùa theo đám đông, làm tổn thương người khác, mất sự tin tưởng.",
            "Xã hội: có thể tiếp tay cho sự sai lệch, định kiến và hành vi gây hại.",
            "Phân tích: dễ bị lợi dụng, tiếp tay cho hành vi sai trái; sự đồng thuận máy móc làm giảm chất lượng thảo luận."
          ],
          "model": "Người thiếu chính kiến dễ giao quyền lựa chọn tương lai của mình cho người khác, từ việc chọn bạn, chọn ngành học đến cách ứng xử. Họ có thể bị lợi dụng, tiếp tay cho việc sai trái và phải gánh chịu hệ quả từ những quyết định chưa được cân nhắc. Đối với tập thể, sự đồng tình máy móc làm giảm chất lượng thảo luận, khiến những ý kiến có giá trị khó được lắng nghe."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Nhiều bạn trẻ có chính kiến, dám bày tỏ và bảo vệ quan điểm bằng lí lẽ, biết từ chối điều sai trái.",
            "Lợi ích: tự tin khi ra quyết định, hạn chế bị lôi kéo, phát triển tư duy phản biện và khả năng thuyết phục, nhận được sự tôn trọng.",
            "Bằng chứng: Báo Sài Gòn Giải Phóng (2/12/2026) ghi nhận một nữ sinh đạt huy chương vàng tranh biện đồng đội và huy chương bạc tranh biện cá nhân tại World Scholar’s Cup."
          ],
          "model": "Ngược lại, nhiều bạn trẻ chủ động tìm hiểu vấn đề, tự tin trình bày và bảo vệ ý kiến bằng lí lẽ. Báo Sài Gòn Giải Phóng ngày 2/12/2026 ghi nhận một nữ sinh, học sinh lớp 9 tại TP.HCM, đạt huy chương vàng tranh biện đồng đội và huy chương bạc tranh biện cá nhân tại vòng chung kết World Scholar’s Cup. Việc rèn luyện tư duy và lập luận giúp người trẻ giao tiếp tự tin, học hỏi từ người khác và đưa ra lựa chọn có căn cứ."
        },
        {
          "heading": "Giải pháp",
          "ideas": [
            "Bản thân: chủ động học hỏi, đọc sách, đặt câu hỏi, đối chiếu nguồn tin, rèn tư duy phản biện, mạnh dạn nêu ý kiến bằng lí lẽ và bằng chứng, chịu trách nhiệm về quyết định.",
            "Gia đình: tôn trọng suy nghĩ của con, khuyến khích tự lựa chọn, hướng dẫn thay vì áp đặt.",
            "Nhà trường và xã hội: tổ chức thảo luận, tranh biện, giáo dục kĩ năng kiểm chứng thông tin, tôn trọng sự khác biệt.",
            "Liên hệ: chủ động phát biểu, kiểm chứng trước khi chia sẻ và biết từ chối lời rủ rê sai trái."
          ],
          "model": "Muốn có chính kiến, mỗi người cần mở rộng hiểu biết, kiểm tra nguồn thông tin và tập đặt câu hỏi trước khi đồng tình. Gia đình nên lắng nghe ý kiến của con, nhà trường có thể tổ chức các buổi tranh luận để học sinh thực hành trình bày và phản hồi. Với bản thân, em sẽ mạnh dạn phát biểu, kiểm chứng thông tin trước khi chia sẻ và sẵn sàng tiếp thu góp ý hợp lí."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định lại ảnh hưởng tiêu cực của việc thiếu chính kiến.",
            "Rút ra bài học: rèn bản lĩnh, tư duy độc lập, khả năng lắng nghe và tinh thần trách nhiệm."
          ],
          "model": "Biết suy nghĩ độc lập là một bước quan trọng trên hành trình trưởng thành. Khi có hiểu biết, bản lĩnh và thái độ cầu thị, người trẻ sẽ tự tin hơn trước những lựa chọn của cuộc đời."
        }
      ],
      "sourceIds": [
        "tin-gia",
        "tranh-bien"
      ],
      "grade": 8
    },
    {
      "id": "y-lai",
      "group": "negative",
      "title": "Thói quen ỷ lại",
      "prompt": "Viết bài văn nghị luận về thói quen ỷ lại của một bộ phận giới trẻ hiện nay.",
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn dắt từ câu tục ngữ “Có thân phải lập thân”.",
            "Giới thiệu vấn đề: thói quen ỷ lại của một bộ phận giới trẻ hiện nay.",
            "Nêu thái độ: phê phán sự phụ thuộc thiếu chủ động, khẳng định cần rèn luyện tính tự lập."
          ],
          "model": "Ông cha ta từng nhắc nhở con cháu qua câu tục ngữ rằng: “Có thân phải lập thân”. Lời dạy giản dị ấy đề cao khả năng tự đứng vững bằng công sức của chính mình. Tuy nhiên, một bộ phận giới trẻ hiện nay vẫn quen trông chờ người khác giải quyết khó khăn thay mình. Thói quen ỷ lại cần được khắc phục để mỗi người thực sự trưởng thành."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Ỷ lại là thói quen dựa dẫm, trông chờ người khác hoặc công cụ thực hiện thay những nhiệm vụ mà bản thân có khả năng và trách nhiệm thực hiện.",
            "Biểu hiện cốt lõi: thiếu chủ động tự giải quyết vấn đề, phụ thuộc vào sự giúp đỡ sẵn có."
          ],
          "model": "Ỷ lại là thói quen dựa dẫm vào người khác hoặc công cụ để giải quyết những nhiệm vụ thuộc khả năng và trách nhiệm của bản thân. Người ỷ lại thường chờ đợi sự giúp đỡ ngay cả khi chưa thử tự làm. Sự hỗ trợ đúng lúc rất đáng quý, song việc phó mặc công việc của mình lâu ngày sẽ làm suy giảm tính tự lập."
        },
        {
          "heading": "Thực trạng",
          "ideas": [
            "Học tập: chờ bạn giải bài, sao chép bài làm, phụ thuộc vào lời giải có sẵn hoặc AI, không chủ động tìm hiểu kiến thức.",
            "Gia đình: trông chờ cha mẹ chuẩn bị đồ dùng, dọn dẹp, giải quyết các vấn đề cá nhân.",
            "Tập thể: đùn đẩy nhiệm vụ cho bạn, chờ người khác đưa ra quyết định.",
            "Bằng chứng: Tạp chí Khoa học Trường Đại học Mở Hà Nội (2026), khảo sát 1.015 sinh viên tại 13 trường, ghi nhận 50,64% thừa nhận phụ thuộc AI."
          ],
          "model": "Trong lớp học, có học sinh chờ bạn làm bài rồi chép lại, khi làm việc nhóm thì để các thành viên khác hoàn thành phần mình. Ở nhà, có bạn phụ thuộc vào cha mẹ từ việc chuẩn bị đồ dùng đến sắp xếp thời gian. Nghiên cứu công bố trên Tạp chí Khoa học Trường Đại học Mở Hà Nội năm 2026, khảo sát 1.015 sinh viên ở 13 trường đại học, ghi nhận 50,64% người tham gia thừa nhận phụ thuộc vào AI. Đây là lời nhắc nhở về nguy cơ lệ thuộc công nghệ trong quá trình học tập."
        },
        {
          "heading": "Nguyên nhân",
          "ideas": [
            "Chủ quan: thiếu tự tin vào khả năng của mình, thiếu kĩ năng tự lập, ngại khó và ngại chịu trách nhiệm, quen được giúp đỡ.",
            "Khách quan: cha mẹ bao bọc, làm thay hoặc quyết định thay con; môi trường ít tạo cơ hội thực hành; công nghệ cung cấp lời giải quá thuận tiện.",
            "Sự giúp đỡ thiếu đúng mức lâu dần có thể làm người trẻ mất cơ hội tự trải nghiệm và trưởng thành."
          ],
          "model": "Thói quen ỷ lại thường bắt đầu từ sự thiếu tự tin, tâm lí sợ thất bại hoặc mong muốn có kết quả nhanh chóng. Khi cha mẹ quá bao bọc, bạn bè dễ dàng làm thay và công nghệ cung cấp đáp án tức thời, người trẻ ít có cơ hội thử sức. Nếu liên tục được giải quyết khó khăn hộ, họ dễ xem sự giúp đỡ là điều hiển nhiên."
        },
        {
          "heading": "Hậu quả",
          "ideas": [
            "Bản thân: hạn chế khả năng tự học, giải quyết vấn đề, ra quyết định; thiếu tự tin khi đối diện với nhiệm vụ mới; dễ đánh mất cơ hội phát triển.",
            "Gia đình: người thân phải gánh thêm công việc, lo lắng khi con chưa thể tự lập.",
            "Tập thể: công việc phân chia thiếu công bằng, giảm hiệu quả và niềm tin giữa các thành viên.",
            "Phân tích: khi quen được làm thay, người trẻ thiếu cơ hội tự giải quyết vấn đề, dễ lúng túng khi không còn hỗ trợ."
          ],
          "model": "Sự ỷ lại khiến người trẻ khó hình thành khả năng tự giải quyết vấn đề. Khi không còn người hỗ trợ, họ dễ lúng túng trước cả những nhiệm vụ quen thuộc. Người thân phải gánh thêm trách nhiệm, còn bạn bè trong nhóm cảm thấy thiếu công bằng. Về lâu dài, sự phụ thuộc làm thu hẹp cơ hội học hỏi và khiến mỗi người khó tự quyết định cuộc sống của mình."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Nhiều bạn trẻ tự lập, chủ động học hỏi và tự tìm cách giải quyết nhiệm vụ trước khi nhờ hỗ trợ.",
            "Lợi ích: phát triển năng lực tự học, kĩ năng giải quyết vấn đề, sự tự tin, làm chủ lựa chọn và giảm gánh nặng cho người thân.",
            "Bằng chứng: VOV đưa tin Nguyễn Việt Hưng không học thêm bên ngoài, đạt thủ khoa kép toàn quốc A01 và D01 năm 2025 nhờ chủ động học tập."
          ],
          "model": "Nhiều bạn trẻ đã chứng minh sức mạnh của tinh thần tự lập bằng những thành tích đáng trân trọng. Theo VOV, Nguyễn Việt Hưng, học sinh Trường THPT chuyên Chu Văn An, không học thêm bên ngoài và đạt danh hiệu thủ khoa kép toàn quốc ở hai tổ hợp A01, D01 năm 2025. Việc chủ động học hỏi giúp người trẻ hiểu sâu kiến thức, tự tin vào năng lực và có khả năng thích nghi khi hoàn cảnh thay đổi."
        },
        {
          "heading": "Giải pháp",
          "ideas": [
            "Bản thân: tập tự thực hiện nhiệm vụ, tự tìm cách giải quyết trước khi nhờ hướng dẫn, rèn kĩ năng tự học, tự phục vụ và tự quyết định phù hợp, sử dụng AI để tham khảo và tự thực hiện bài làm.",
            "Gia đình: giao việc phù hợp, tạo cơ hội lựa chọn và chịu trách nhiệm, hướng dẫn con tự thực hiện nhiệm vụ.",
            "Nhà trường: tăng hoạt động tự học, trải nghiệm và phân công nhiệm vụ cá nhân rõ ràng.",
            "Liên hệ: tự chuẩn bị bài, đồ dùng, hoàn thành phần việc của mình, biết nhờ giúp đỡ đúng lúc."
          ],
          "model": "Để thoát khỏi sự ỷ lại, mỗi người hãy thử tự hoàn thành công việc trước khi nhờ giúp đỡ, học cách tìm tài liệu và chịu trách nhiệm về lựa chọn của mình. Gia đình cần tạo cơ hội để con tự chăm sóc bản thân, nhà trường nên giao nhiệm vụ phù hợp với năng lực. Em sẽ tự chuẩn bị bài, tự tìm lời giải rồi mới hỏi thầy cô khi thực sự cần, đồng thời sử dụng AI như công cụ hỗ trợ học tập."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định tác hại của thói quen ỷ lại.",
            "Rút ra bài học: tự lập, chủ động, dám chịu trách nhiệm và biết hợp tác đúng mức."
          ],
          "model": "Muốn vững vàng bước vào đời, mỗi người cần rèn luyện tính tự lập ngay từ những công việc nhỏ. Khi biết tự mình vượt qua khó khăn, ta sẽ có thêm niềm tin để chinh phục những mục tiêu lớn hơn."
        }
      ],
      "sourceIds": [
        "ai",
        "hung"
      ],
      "grade": 8
    },
    {
      "id": "vo-trach-nhiem",
      "group": "negative",
      "title": "Lối sống vô trách nhiệm",
      "prompt": "Viết bài văn nghị luận về lối sống vô trách nhiệm của một bộ phận giới trẻ hiện nay.",
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn dắt từ câu tục ngữ “Nói lời phải giữ lấy lời”.",
            "Giới thiệu vấn đề: lối sống vô trách nhiệm của một bộ phận giới trẻ.",
            "Nêu thái độ: phê phán lối sống vô trách nhiệm, đề cao ý thức thực hiện bổn phận."
          ],
          "model": "Câu tục ngữ quen thuộc “Nói lời phải giữ lấy lời” là lời nhắc nhở của ông cha ta về cách sống đáng tin cậy. Mỗi lời hứa, việc làm đều có thể ảnh hưởng đến bản thân và những người xung quanh. Thế nhưng, một bộ phận giới trẻ hiện nay vẫn xem nhẹ bổn phận, tùy tiện hành động rồi tìm cách thoái thác hậu quả. Lối sống vô trách nhiệm ấy cần được phê phán."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Trách nhiệm là ý thức thực hiện bổn phận, nhiệm vụ và chịu trách nhiệm về lời nói, hành động, quyết định của mình.",
            "Vô trách nhiệm là thái độ xem nhẹ hoặc né tránh bổn phận, không quan tâm đến hậu quả do hành động của bản thân gây ra.",
            "Biểu hiện: thất hứa, đùn đẩy, đổ lỗi, coi thường quy định và lợi ích chung."
          ],
          "model": "Trách nhiệm là ý thức thực hiện bổn phận, giữ cam kết và chịu trách nhiệm về hệ quả từ hành động của mình. Người sống vô trách nhiệm thường bỏ bê nhiệm vụ, vi phạm quy định hoặc đổ lỗi cho người khác khi mắc sai lầm. Họ dễ đặt sự thuận tiện cá nhân lên trên lợi ích chung."
        },
        {
          "heading": "Thực trạng",
          "ideas": [
            "Bản thân: không hoàn thành nhiệm vụ đã nhận, thất hứa, né tránh việc nhận lỗi và sửa sai.",
            "Gia đình: bỏ bê phần việc đã được phân công, để người thân phải gánh vác.",
            "Tập thể: đùn đẩy nhiệm vụ, đổ lỗi khi mắc sai sót, làm ảnh hưởng tiến độ nhóm.",
            "Xã hội: xả rác, xem nhẹ quy định an toàn giao thông, chia sẻ thông tin thiếu kiểm chứng.",
            "Bằng chứng: Báo Chính phủ (22/9/2026) ghi nhận 7.580 trường hợp học sinh, sinh viên vi phạm giao thông ở TP.HCM trong tám tháng đầu năm, trong đó 2.022 trường hợp không đội mũ bảo hiểm."
          ],
          "model": "Lối sống ấy xuất hiện từ những việc nhỏ như thất hứa, bỏ phần việc trong nhóm, không tuân thủ nội quy đến những hành vi gây nguy hiểm cho cộng đồng. Theo Báo Chính phủ ngày 22/9/2026, trong tám tháng đầu năm, Công an TP.HCM xử lí 7.580 trường hợp học sinh, sinh viên vi phạm giao thông, trong đó 2.022 trường hợp không đội mũ bảo hiểm. Những hành vi xem nhẹ quy tắc an toàn cho thấy sự cần thiết phải giáo dục ý thức trách nhiệm từ sớm."
        },
        {
          "heading": "Nguyên nhân",
          "ideas": [
            "Chủ quan: thiếu ý thức về bổn phận, chưa nhận thức đầy đủ hậu quả, chỉ quan tâm đến sự thuận tiện trước mắt, sợ nhận lỗi.",
            "Khách quan: thiếu sự giáo dục, nhắc nhở và làm gương từ người lớn, môi trường dung túng việc đùn đẩy, tác động tiêu cực của bạn bè.",
            "Chưa có thói quen chịu trách nhiệm từ những việc nhỏ."
          ],
          "model": "Một số người trẻ chưa nhận thức đầy đủ hệ quả hành động, có tâm lí chủ quan hoặc quen được người khác sửa chữa sai lầm thay mình. Gia đình thiếu nhất quán trong giáo dục, môi trường dung túng cho hành vi sai trái cũng có thể làm họ xem nhẹ kỉ luật. Khi những lỗi nhỏ liên tục bị bỏ qua, ý thức trách nhiệm khó hình thành."
        },
        {
          "heading": "Hậu quả",
          "ideas": [
            "Bản thân: mất uy tín, cơ hội và sự tin tưởng, có thể phải chịu trách nhiệm về sai phạm của mình.",
            "Gia đình, tập thể: gây thêm gánh nặng, gián đoạn công việc chung, nảy sinh mâu thuẫn.",
            "Xã hội: có thể gây thiệt hại tài sản, mất an toàn và tổn hại tính mạng người khác.",
            "Bằng chứng: cùng nguồn ghi nhận 39 vụ tai nạn giao thông liên quan học sinh, sinh viên; mỗi vụ có nguyên nhân riêng nhưng số liệu nhắc nhở về trách nhiệm bảo đảm an toàn."
          ],
          "model": "Sống vô trách nhiệm khiến mỗi người mất uy tín, làm người khác phải gánh hậu quả và cản trở công việc chung. Đáng lo hơn, Báo Chính phủ cũng ghi nhận 39 vụ tai nạn giao thông liên quan học sinh, sinh viên tại TP.HCM trong tám tháng đầu năm 2026. Dù mỗi vụ có nguyên nhân riêng, những con số ấy nhắc nhở người trẻ phải nghiêm túc bảo vệ sự an toàn của bản thân và cộng đồng. Một quyết định tùy tiện có thể để lại hệ quả không thể sửa chữa."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Nhiều bạn trẻ sống có trách nhiệm, giữ lời hứa, thực hiện nghĩa vụ, biết nhận lỗi và hành động đúng trước quyền lợi của người khác.",
            "Lợi ích: được tin tưởng, tôn trọng, nâng cao uy tín, góp phần bảo vệ quyền lợi của mọi người và hiệu quả công việc chung.",
            "Bằng chứng: VTV (24/11/2025) đưa tin Nguyễn Minh Thư và Vũ Ngọc Ánh Tuyên, học sinh lớp 8 ở Lâm Đồng, giao hơn 2,3 triệu đồng nhặt được cho công an để tìm người đánh rơi."
          ],
          "model": "Đáng trân trọng là vẫn có nhiều bạn trẻ hành xử có trách nhiệm trong đời sống. VTV ngày 24/11/2025 đưa tin hai học sinh lớp 8 ở Lâm Đồng là Nguyễn Minh Thư và Vũ Ngọc Ánh Tuyên đã mang hơn 2,3 triệu đồng nhặt được đến công an xã để tìm người đánh rơi. Hành động ấy thể hiện sự trung thực và ý thức đối với quyền lợi của người khác. Người sống có trách nhiệm sẽ tạo dựng được niềm tin và góp phần gìn giữ những giá trị tốt đẹp trong cộng đồng."
        },
        {
          "heading": "Giải pháp",
          "ideas": [
            "Bản thân: hiểu rõ nhiệm vụ, giữ lời hứa, chấp hành nội quy, làm việc đến nơi đến chốn, nhận lỗi và chủ động khắc phục hậu quả.",
            "Gia đình: làm gương, phân công công việc phù hợp, giáo dục con về bổn phận, không bao che sai phạm.",
            "Nhà trường, xã hội: rèn luyện ý thức công dân, tạo cơ hội trải nghiệm, nhắc nhở và biểu dương hành vi có trách nhiệm.",
            "Liên hệ: đúng giờ, hoàn thành bài tập, thực hiện phần việc nhóm, đội mũ bảo hiểm và tuân thủ nội quy."
          ],
          "model": "Để hình thành lối sống có trách nhiệm, mỗi người cần suy nghĩ trước khi hành động, thực hiện đúng cam kết và dũng cảm nhận lỗi, sửa lỗi. Cha mẹ và thầy cô nên làm gương, giao nhiệm vụ rõ ràng và giúp học sinh hiểu hệ quả của lựa chọn. Em sẽ hoàn thành phần việc được giao, giữ lời hứa, chấp hành quy định giao thông và chủ động khắc phục khi mắc sai sót."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định lại tác hại của lối sống vô trách nhiệm.",
            "Rút ra bài học: ý thức về nghĩa vụ bản thân, có trách nhiệm với gia đình, tập thể và xã hội."
          ],
          "model": "Sự trưởng thành thể hiện qua cách ta thực hiện bổn phận và đối diện với hệ quả của những việc mình làm. Hãy xây dựng lòng tin bằng những hành động có trách nhiệm, dù nhỏ bé trong đời sống hằng ngày."
        }
      ],
      "sourceIds": [
        "giao-thong",
        "tra-tien"
      ],
      "grade": 8
    },
    {
      "id": "tri-hoan",
      "group": "negative",
      "title": "Thói quen trì hoãn",
      "prompt": "Viết bài văn nghị luận về thói quen trì hoãn của một bộ phận giới trẻ hiện nay.",
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn dắt từ câu tục ngữ “Việc hôm nay chớ để ngày mai”.",
            "Giới thiệu vấn đề: thói quen trì hoãn trong học tập, công việc và đời sống của một bộ phận giới trẻ.",
            "Nêu thái độ: nhận thức tác hại, khẳng định cần hành động đúng lúc."
          ],
          "model": "“Việc hôm nay chớ để ngày mai.”- câu tục ngữ nhắc nhở chúng ta trân trọng thời gian và chủ động hoàn thành công việc. Thế nhưng, nhiều bạn trẻ vẫn có thói quen dời việc cần làm đến phút cuối, để rồi rơi vào vòng luẩn quẩn của vội vã và tiếc nuối. Trì hoãn là thói quen cần được nhận diện và thay đổi từ sớm."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Trì hoãn là việc chậm bắt đầu hoặc kéo dài thời gian thực hiện một nhiệm vụ dù biết cần hoàn thành và có thể gặp hậu quả bất lợi.",
            "Người thường xuyên trì hoãn dễ viện lí do, lựa chọn việc thú vị hơn và chỉ hành động khi thời hạn đến gần."
          ],
          "model": "Trì hoãn là việc chậm bắt đầu hoặc cố tình dời nhiệm vụ cần thực hiện dù biết sự chậm trễ có thể gây bất lợi. Người hay trì hoãn thường tự nhủ còn nhiều thời gian, chờ có hứng mới hành động hoặc ưu tiên những việc dễ chịu trước mắt. Lâu ngày, công việc tích tụ và trở nên khó giải quyết hơn."
        },
        {
          "heading": "Thực trạng",
          "ideas": [
            "Học tập: để bài tập đến sát hạn, ôn thi dồn vào những ngày cuối, chậm đọc tài liệu và chuẩn bị bài.",
            "Sinh hoạt: trì hoãn việc nhà, kế hoạch rèn luyện, việc cá nhân.",
            "Công việc: chậm tiến độ nhóm, nộp sản phẩm muộn, thường xuyên thay đổi kế hoạch.",
            "Bằng chứng: nghiên cứu trên Tạp chí Khoa học Trường Đại học Sư phạm Hà Nội (2023), khảo sát 437 học sinh THPT tại Nghệ An, ghi nhận liên hệ giữa nghiện điện thoại thông minh và trì hoãn học tập."
          ],
          "model": "Không khó để bắt gặp cảnh học sinh định ôn bài từ đầu tuần nhưng mãi đến tối trước ngày kiểm tra mới mở sách, hoặc làm bài tập sát giờ nộp. Nghiên cứu đăng trên Tạp chí Khoa học Trường Đại học Sư phạm Hà Nội năm 2023 khảo sát 437 học sinh THPT tại Nghệ An và ghi nhận mối liên hệ giữa nghiện điện thoại thông minh với trì hoãn học tập. Kết quả nhắc nhở người trẻ chú ý đến cách sử dụng thời gian và những yếu tố gây sao nhãng."
        },
        {
          "heading": "Nguyên nhân",
          "ideas": [
            "Chủ quan: thiếu kĩ năng quản lí thời gian, chưa biết ưu tiên nhiệm vụ, sợ thất bại, ngại việc khó hoặc cầu toàn, thiếu động lực.",
            "Khách quan: điện thoại, mạng xã hội và trò chơi gây sao nhãng; nhiệm vụ quá nhiều hoặc chưa rõ yêu cầu; môi trường học tập thiếu tập trung.",
            "Phân tích: điện thoại và các hoạt động giải trí có thể làm gián đoạn sự tập trung; nghiên cứu ghi nhận mối liên hệ, không khẳng định quan hệ nhân quả."
          ],
          "model": "Trì hoãn có thể bắt nguồn từ việc thiếu kế hoạch, sợ làm sai, cảm thấy nhiệm vụ quá khó hoặc chưa biết bắt đầu từ đâu. Những thông báo trên điện thoại và thú vui giải trí dễ kéo sự chú ý khỏi công việc. Khi quen chọn cảm giác dễ chịu tức thời, người trẻ càng khó duy trì tiến độ và dễ tiếp tục trì hoãn ở lần sau."
        },
        {
          "heading": "Hậu quả",
          "ideas": [
            "Bản thân: thiếu thời gian chuẩn bị, làm bài vội vàng, giảm chất lượng, tăng áp lực khi thời hạn đến gần, bỏ lỡ cơ hội.",
            "Gia đình, tập thể: gây lo lắng, làm chậm tiến độ chung và giảm sự tin tưởng.",
            "Phân tích: việc dồn nhiệm vụ đến sát hạn làm giảm thời gian kiểm tra, tăng áp lực và ảnh hưởng tiến độ tập thể."
          ],
          "model": "Một bài tập để quá lâu có thể trở thành cả chồng bài cần giải quyết. Khi thời hạn đến gần, người trẻ phải làm vội, thiếu thời gian kiểm tra và dễ mắc sai sót. Áp lực tích tụ khiến việc học trở nên nặng nề. Trong công việc nhóm, chỉ một thành viên chậm tiến độ cũng có thể khiến cả nhóm không kịp hoàn thành nhiệm vụ, ảnh hưởng đến uy tín và cơ hội của mọi người."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Nhiều bạn trẻ chủ động bắt đầu đúng lúc, học tập đều đặn, thực hiện nhiệm vụ theo kế hoạch.",
            "Lợi ích: có đủ thời gian chuẩn bị, kiểm tra và hoàn thiện công việc, giảm áp lực sát hạn, nâng cao hiệu quả, giữ uy tín với tập thể.",
            "Bằng chứng: Báo Huế ngày nay ghi nhận Trần Gia Phúc học đều mỗi ngày, đạt 29,25 điểm và trở thành thủ khoa khối B00 của TP. Huế năm 2025."
          ],
          "model": "Trái lại, những bạn trẻ biết làm việc đúng lúc thường có thời gian đào sâu kiến thức, sửa chữa sai sót và chủ động trước thử thách. Báo Huế ngày nay đưa tin Trần Gia Phúc, học sinh Trường THPT chuyên Quốc Học - Huế, duy trì việc học đều đặn và đạt 29,25 điểm, trở thành thủ khoa khối B00 của thành phố trong kì thi tốt nghiệp THPT năm 2025. Thành quả ấy gợi nhắc giá trị của những nỗ lực được tích lũy mỗi ngày."
        },
        {
          "heading": "Giải pháp",
          "ideas": [
            "Bản thân: xác định mục tiêu, lập kế hoạch theo thời hạn, chia nhiệm vụ lớn thành bước nhỏ, bắt đầu từ việc vừa sức; hạn chế yếu tố gây sao nhãng, nghỉ ngơi hợp lí.",
            "Gia đình: hỗ trợ xây dựng thói quen sinh hoạt, động viên thay vì gây áp lực.",
            "Nhà trường: giao nhiệm vụ rõ ràng, hướng dẫn quản lí thời gian, theo dõi tiến độ và hỗ trợ học sinh gặp khó khăn.",
            "Liên hệ: chuẩn bị bài và làm bài tập từng ngày, đặt thời hạn sớm hơn hạn nộp, tự đánh giá tiến độ."
          ],
          "model": "Muốn khắc phục trì hoãn, ta nên chia nhiệm vụ lớn thành bước nhỏ, xác định thời điểm bắt đầu và đặt thời hạn cụ thể cho từng bước. Hạn chế thông báo gây phân tâm, bố trí thời gian nghỉ ngơi hợp lí và theo dõi tiến độ cũng rất hữu ích. Gia đình, nhà trường cần hướng dẫn trẻ lập kế hoạch phù hợp. Em sẽ chuẩn bị bài mỗi ngày, hoàn thành từng phần sớm và dành thời gian kiểm tra trước khi nộp."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định tác hại của trì hoãn đối với thời gian, hiệu quả và cơ hội phát triển.",
            "Rút ra bài học: hành động đúng lúc, kiên trì thực hiện kế hoạch."
          ],
          "model": "Thời gian đã qua không thể lấy lại. Vì vậy, thay vì chờ một thời điểm hoàn hảo, mỗi người hãy bắt đầu từ việc vừa sức ngay hôm nay và kiên trì thực hiện kế hoạch của mình."
        }
      ],
      "sourceIds": [
        "dien-thoai",
        "phuc"
      ],
      "grade": 8
    },
    {
      "id": "ich-ki-vo-cam",
      "group": "negative",
      "title": "Lối sống ích kỉ, vô cảm",
      "prompt": "Viết bài văn nghị luận về lối sống ích kỉ, vô cảm của một bộ phận giới trẻ hiện nay.",
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn dắt từ câu tục ngữ “Thương người như thể thương thân”.",
            "Giới thiệu vấn đề: lối sống ích kỉ, vô cảm của một bộ phận giới trẻ.",
            "Nêu thái độ: phê phán thái độ chỉ nghĩ đến mình, thờ ơ với người khác; đề cao tình yêu thương."
          ],
          "model": "Câu tục ngữ “Thương người như thể thương thân” là lời dạy của ông cha qua nhiều thế hệ về truyền thống tương thân tương ái. Trong cuộc sống hiện đại, sự quan tâm và sẻ chia vẫn là nền tảng của những mối quan hệ tốt đẹp. Đáng buồn thay, một bộ phận giới trẻ lại chỉ nghĩ đến lợi ích riêng và dửng dưng trước khó khăn của người khác. Lối sống ích kỉ, vô cảm ấy rất đáng phê phán."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Ích kỉ là thái độ chỉ quan tâm đến lợi ích cá nhân, xem nhẹ hoặc xâm phạm quyền lợi chính đáng của người khác.",
            "Vô cảm là thái độ thờ ơ, thiếu quan tâm và đồng cảm trước cảm xúc, khó khăn, nỗi đau của người khác.",
            "Hai biểu hiện có thể đi cùng nhau, làm suy giảm tình yêu thương và tinh thần sẻ chia."
          ],
          "model": "Ích kỉ là thái độ đặt lợi ích của mình lên trên quyền lợi chính đáng của người khác. Vô cảm là sự thờ ơ, thiếu đồng cảm trước nỗi đau và khó khăn của những người xung quanh. Khi hai thói xấu này tồn tại, con người dễ xem nhẹ nghĩa vụ sẻ chia và bỏ qua những điều cần quan tâm."
        },
        {
          "heading": "Thực trạng",
          "ideas": [
            "Gia đình: ít quan tâm người thân, chỉ đòi hỏi quyền lợi mà không chia sẻ công việc.",
            "Nhà trường: không muốn giúp bạn, tranh công, đùn đẩy phần việc, cười đùa trước nỗi buồn của bạn.",
            "Xã hội và mạng xã hội: thờ ơ trước người gặp nạn, chế giễu, quay clip hoặc lan truyền hình ảnh làm tổn thương người khác.",
            "Bằng chứng: VTV (12/4/2025) đưa tin vụ nữ sinh bị đánh hội đồng tại TP Thủ Đức; một số học sinh chứng kiến còn cười đùa, quay clip."
          ],
          "model": "Trong gia đình, có bạn chỉ biết đòi hỏi mà ít hỏi han cha mẹ. Ở trường, có người tranh công, chế giễu bạn gặp khó khăn. VTV ngày 12/4/2025 đưa tin về vụ nữ sinh bị đánh hội đồng tại TP Thủ Đức, trong đó một số học sinh chứng kiến còn cười đùa và quay clip. Cách ứng xử ấy cho thấy sự thờ ơ trước nỗi đau của bạn bè có thể biến một tình huống đáng được giúp đỡ thành trò tiêu khiển."
        },
        {
          "heading": "Nguyên nhân",
          "ideas": [
            "Chủ quan: quá coi trọng lợi ích cá nhân, thiếu lòng đồng cảm, chưa ý thức được hậu quả của lời nói và hành động, ngại bất tiện hoặc sợ liên lụy.",
            "Khách quan: thiếu sự giáo dục và làm gương về tình yêu thương, áp lực cạnh tranh, nội dung tiêu cực trên mạng xã hội, tâm lí đám đông.",
            "Môi trường có hành vi chế giễu được dung túng dễ khiến người trẻ xem sự thờ ơ là bình thường."
          ],
          "model": "Lối sống ích kỉ, vô cảm có thể bắt nguồn từ việc quá coi trọng lợi ích cá nhân, thiếu khả năng đặt mình vào hoàn cảnh người khác hoặc e ngại bất tiện. Tâm lí đám đông và những nội dung chế giễu trên mạng xã hội cũng có thể làm người trẻ dần xem nhẹ cảm xúc của người khác. Nếu gia đình và nhà trường ít chú trọng giáo dục lòng nhân ái, những biểu hiện ấy càng dễ trở thành thói quen."
        },
        {
          "heading": "Hậu quả",
          "ideas": [
            "Bản thân: mất sự tin tưởng, tình bạn và cơ hội xây dựng các mối quan hệ tốt đẹp.",
            "Người khác: bị xem nhẹ quyền lợi, cảm thấy cô độc, tổn thương, có thể không nhận được hỗ trợ kịp thời.",
            "Xã hội: giảm sự đoàn kết, sự thờ ơ hoặc cổ vũ hành vi sai trái có thể khiến bạo lực tiếp diễn.",
            "Bằng chứng: VTV (28/3/2025) đưa tin nữ sinh lớp 11 ở Vinh bị đánh hội đồng, chấn thương vùng mặt và phải nhập viện; cần báo người lớn để hỗ trợ nạn nhân an toàn."
          ],
          "model": "Người ích kỉ khó xây dựng tình bạn bền vững vì các mối quan hệ cần sự quan tâm từ hai phía. Người gặp khó khăn cũng có thể cảm thấy bị bỏ rơi khi không nhận được hỗ trợ cần thiết. VTV ngày 28/3/2025 thông tin một nữ sinh lớp 11 ở thành phố Vinh phải nhập viện vì bị đánh hội đồng. Những người chứng kiến bạo lực cần tìm cách báo người lớn để bảo vệ nạn nhân an toàn. Nếu cộng đồng quen im lặng trước hành vi sai trái, niềm tin và tình đoàn kết sẽ suy giảm."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Nhiều bạn trẻ sống nhân ái, biết lắng nghe, sẻ chia và sẵn lòng giúp đỡ người gặp khó khăn.",
            "Lợi ích: người được giúp giảm bớt khó khăn, có thêm động lực, người giúp đỡ nhận được tình cảm, sự tin tưởng và xây dựng mối quan hệ tốt đẹp, cộng đồng thêm đoàn kết.",
            "Bằng chứng: Báo Tuổi Trẻ (17/11/2025) ghi nhận chương trình thiện nguyện do học sinh, giáo viên và phụ huynh thực hiện gây quỹ 140 triệu đồng giúp đồng bào vùng lũ."
          ],
          "model": "May mắn thay, nhiều bạn trẻ vẫn nhiệt tình sẻ chia. Theo Báo Tuổi Trẻ ngày 17/11/2025, chương trình thiện nguyện do học sinh, giáo viên và phụ huynh thực hiện đã gây quỹ 140 triệu đồng giúp đồng bào vùng lũ. Việc các em góp thời gian và công sức cho hoạt động ấy cho thấy lòng nhân ái có thể trở thành sự hỗ trợ thiết thực. Người biết sẻ chia cũng vun đắp được tình cảm, niềm tin và những mối quan hệ tốt đẹp."
        },
        {
          "heading": "Giải pháp",
          "ideas": [
            "Bản thân: tập đặt mình vào hoàn cảnh người khác, lắng nghe, giúp đỡ bằng hành động cụ thể, không chế giễu hay lan truyền nội dung gây tổn thương.",
            "Gia đình: giáo dục lòng nhân ái, làm gương qua việc sẻ chia, khuyến khích con quan tâm người thân.",
            "Nhà trường và xã hội: tổ chức hoạt động thiện nguyện, rèn kĩ năng ứng xử, thiết lập kênh hỗ trợ khi có bạo lực học đường.",
            "Liên hệ: giúp bạn trong khả năng, chia sẻ việc nhà, báo người lớn khi chứng kiến bạo lực, không cổ vũ hoặc phát tán clip."
          ],
          "model": "Để thay đổi lối sống ích kỉ, vô cảm, mỗi người hãy tập lắng nghe, tôn trọng cảm xúc và giúp đỡ người khác trong khả năng. Gia đình cần làm gương qua cách ứng xử, nhà trường nên tổ chức hoạt động thiện nguyện và hướng dẫn học sinh tìm sự hỗ trợ khi chứng kiến bạo lực. Em sẽ quan tâm người thân, giúp bạn khi có thể, báo thầy cô khi thấy bạn bị bắt nạt và không lan truyền hình ảnh làm tổn thương người khác."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định tác hại của lối sống ích kỉ, vô cảm.",
            "Rút ra bài học: rèn luyện lòng nhân ái, sự đồng cảm, tinh thần sẻ chia và trách nhiệm với cộng đồng."
          ],
          "model": "Một xã hội giàu tình người được vun đắp từ những lựa chọn giản dị trong đời sống hằng ngày. Hãy biết sống bao dung, quan tâm và sẻ chia để mỗi người đều có thể cảm nhận được sự ấm áp của cộng đồng."
        }
      ],
      "sourceIds": [
        "bao-luc",
        "tu-thien",
        "vinh"
      ],
      "grade": 8
    },
    {
      "id": "trach-nhiem-hoc-tap",
      "group": "positive",
      "grade": 8,
      "title": "Trách nhiệm với việc học tập",
      "prompt": "Viết bài văn nghị luận về trách nhiệm của học sinh đối với việc học tập.",
      "sourceIds": [
        "hung",
        "phuc"
      ],
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Nêu vấn đề từ công việc học hằng ngày",
            "Khẳng định trách nhiệm học tập giúp trưởng thành"
          ],
          "model": "Mỗi ngày đến trường, học sinh đều có cơ hội hiểu thêm về thế giới và phát triển năng lực của mình. Để tận dụng cơ hội ấy, chúng ta cần ý thức rõ trách nhiệm của bản thân đối với việc học tập."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Chủ động, nghiêm túc hoàn thành nhiệm vụ học tập",
            "Trung thực, sửa lỗi, tìm trợ giúp khi cần"
          ],
          "model": "Có trách nhiệm với việc học là tự giác thực hiện nhiệm vụ, trung thực trong kiểm tra và chủ động khắc phục những điều mình chưa hiểu. Trách nhiệm thể hiện ở cả quá trình cố gắng lẫn cách ứng xử trước kết quả."
        },
        {
          "heading": "Biểu hiện",
          "ideas": [
            "Chuẩn bị bài, ghi chép, luyện tập đều",
            "Hỏi thầy cô, hợp tác với bạn nhưng tự làm nhiệm vụ"
          ],
          "model": "Trong lớp, học sinh có trách nhiệm chú ý nghe giảng, mạnh dạn đặt câu hỏi. Ở nhà, các em hoàn thành bài đúng hạn, tự kiểm tra bài làm và sắp xếp thời gian học, nghỉ ngơi hợp lí."
        },
        {
          "heading": "Ý nghĩa đối với cá nhân",
          "ideas": [
            "Kiến thức vững, biết tự học",
            "Bằng chứng: Nguyễn Việt Hưng chủ động tự học"
          ],
          "model": "VOV đưa tin năm 2025, Nguyễn Việt Hưng, học sinh THPT chuyên Chu Văn An, đạt thành tích thủ khoa ở hai tổ hợp A01 và D01 nhờ quá trình học tập chủ động. Việc tự học giúp người học nhận ra điểm yếu, củng cố kiến thức và phát triển khả năng giải quyết vấn đề."
        },
        {
          "heading": "Ý nghĩa đối với cộng đồng",
          "ideas": [
            "Tạo tập thể đáng tin cậy, hỗ trợ nhau tiến bộ",
            "Bằng chứng: Trần Gia Phúc học đều mỗi ngày; từ đó liên hệ thói quen học đều"
          ],
          "model": "Báo Huế ngày nay từng giới thiệu Trần Gia Phúc, thủ khoa B00 của Huế năm 2025, với thói quen học đều mỗi ngày. Nếu mỗi thành viên trong lớp đều có ý thức học tập như vậy, các hoạt động nhóm sẽ diễn ra hiệu quả hơn và việc hỗ trợ lẫn nhau sẽ có nền tảng vững chắc."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Phê phán sao chép, bỏ nhiệm vụ, gian lận",
            "Hậu quả: kiến thức hổng, mất niềm tin"
          ],
          "model": "Một số học sinh vẫn chép bài của bạn, bỏ việc được giao hoặc gian lận để có điểm cao. Những hành vi này khiến kiến thức không được tích lũy và làm suy giảm niềm tin giữa học sinh với thầy cô, bạn bè."
        },
        {
          "heading": "Bài học và hành động",
          "ideas": [
            "Đặt mục tiêu, tự kiểm tra, hỏi khi chưa hiểu",
            "Giúp bạn bằng cách hướng dẫn thay vì làm hộ"
          ],
          "model": "Em sẽ lập kế hoạch theo từng ngày, tự thực hiện bài tập trước khi tham khảo lời giải và dành thời gian sửa lỗi. Khi làm việc nhóm, em cần hoàn thành phần việc của mình và hỗ trợ bạn bằng cách giải thích những điều mình hiểu."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định trách nhiệm là nền tảng phát triển",
            "Liên hệ việc nhỏ mỗi ngày"
          ],
          "model": "Ý thức trách nhiệm trong học tập được hình thành từ những việc nhỏ. Khi biết quý trọng cơ hội học hỏi và nỗ lực đúng cách, mỗi học sinh sẽ dần trở nên độc lập và đáng tin cậy hơn."
        }
      ]
    },
    {
      "id": "y-chi-nghi-luc",
      "group": "positive",
      "grade": 8,
      "title": "Ý chí, nghị lực",
      "prompt": "Viết bài văn nghị luận về ý nghĩa của ý chí, nghị lực trong cuộc sống.",
      "sourceIds": [
        "hung",
        "hien"
      ],
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn từ khó khăn trong quá trình trưởng thành",
            "Khẳng định nghị lực giúp vượt thử thách"
          ],
          "model": "Không phải con đường nào trong cuộc sống cũng bằng phẳng. Khi gặp khó khăn, ý chí và nghị lực giúp con người giữ vững mục tiêu, tìm cách vượt qua trở ngại và tiếp tục trưởng thành."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Ý chí: quyết tâm theo đuổi mục tiêu",
            "Nghị lực: sức mạnh tinh thần giúp vượt trở ngại"
          ],
          "model": "Ý chí là sự quyết tâm hướng đến mục tiêu đã chọn. Nghị lực thể hiện ở khả năng đứng vững trước khó khăn, tiếp tục cố gắng và biết điều chỉnh cách làm khi cần thiết."
        },
        {
          "heading": "Biểu hiện",
          "ideas": [
            "Dám thử sức, kiên nhẫn sửa sai",
            "Tìm phương pháp phù hợp và sự hỗ trợ"
          ],
          "model": "Trong học tập, nghị lực thể hiện khi ta bình tĩnh nhìn lại một bài kiểm tra chưa tốt, hỏi người có kinh nghiệm rồi luyện tập thêm. Trong đời sống, đó còn là thái độ không vội từ bỏ nhiệm vụ vì một lần thất bại."
        },
        {
          "heading": "Ý nghĩa đối với cá nhân",
          "ideas": [
            "Giúp củng cố năng lực, sự tự tin",
            "Ví dụ Nguyễn Việt Hưng tự học và đạt thành tích"
          ],
          "model": "VOV ghi nhận Nguyễn Việt Hưng, học sinh THPT chuyên Chu Văn An, đã tự học và đạt thủ khoa hai tổ hợp A01, D01 năm 2025. Sự nỗ lực bền bỉ trong hành trình ấy cho thấy việc kiên trì rèn luyện có thể mở rộng cơ hội phát triển."
        },
        {
          "heading": "Ý nghĩa đối với cộng đồng",
          "ideas": [
            "Truyền động lực, xây dựng môi trường khuyến khích cố gắng",
            "Ví dụ một nữ sinh duy trì thành tích"
          ],
          "model": "Theo Báo Hà Tĩnh, một nữ sinh đạt giải Nhất quốc gia môn Địa lí hai năm liên tiếp. Những tấm gương như vậy có thể khích lệ bạn bè tin vào khả năng tiến bộ của mình, tạo nên tinh thần cùng nhau học hỏi và vượt khó."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Phê phán dễ đầu hàng, né tránh mọi khó khăn",
            "Không đánh đồng cạn sức, cần nghỉ hoặc đổi mục tiêu với thiếu ý chí"
          ],
          "model": "Có người vội bỏ cuộc sau một thất bại dù vẫn có thể tìm cách cải thiện. Thái độ ấy làm hẹp cơ hội trưởng thành. Bền chí cũng cần gắn với khả năng nhìn nhận giới hạn và điều chỉnh mục tiêu phù hợp."
        },
        {
          "heading": "Bài học và hành động",
          "ideas": [
            "Đặt mục tiêu vừa sức, chia bước, theo dõi tiến bộ",
            "Hỏi trợ giúp, nghỉ ngơi hợp lí"
          ],
          "model": "Mỗi học sinh có thể rèn nghị lực bằng cách đặt mục tiêu vừa sức, chia nhiệm vụ khó thành từng bước và theo dõi tiến bộ. Khi trở ngại vượt quá khả năng, em sẽ tìm sự hỗ trợ để tiếp tục thực hiện mục tiêu một cách hợp lí."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định ý nghĩa của nghị lực",
            "Liên hệ chủ động sửa sai"
          ],
          "model": "Ý chí và nghị lực giúp con người thêm vững vàng trước thử thách. Em sẽ học cách đối diện khó khăn, sửa sai và tiếp tục cố gắng từ những việc gần gũi nhất."
        }
      ]
    },
    {
      "id": "bao-ve-moi-truong",
      "group": "positive",
      "grade": 8,
      "title": "Bảo vệ thiên nhiên và môi trường",
      "prompt": "Viết bài văn nghị luận về trách nhiệm của học sinh đối với việc bảo vệ thiên nhiên và giữ gìn vệ sinh môi trường.",
      "sourceIds": [
        "rac-truong",
        "rac-than-thien"
      ],
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn từ không gian lớp học, sân trường",
            "Khẳng định trách nhiệm bảo vệ môi trường"
          ],
          "model": "Một sân trường sạch sẽ, hàng cây xanh mát và dòng nước trong là những điều tưởng chừng bình dị nhưng rất đáng quý. Mỗi học sinh đều có trách nhiệm góp phần bảo vệ thiên nhiên và giữ gìn môi trường sống."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Giữ gìn nguồn tài nguyên, cảnh quan và vệ sinh",
            "Giảm rác, sử dụng tài nguyên hợp lí"
          ],
          "model": "Bảo vệ môi trường là thực hiện những việc giúp hạn chế ô nhiễm, giữ gìn không gian sống và sử dụng tài nguyên một cách hợp lí. Với học sinh, trách nhiệm ấy bắt đầu từ thói quen sinh hoạt hằng ngày."
        },
        {
          "heading": "Biểu hiện",
          "ideas": [
            "Bỏ rác đúng nơi, giảm đồ dùng một lần, tiết kiệm điện nước",
            "Chăm sóc cây xanh, phân loại rác theo hướng dẫn"
          ],
          "model": "Học sinh có thể đem bình nước cá nhân, bỏ rác đúng chỗ, tiết kiệm giấy và chăm sóc cây trong trường. Khi có hoạt động thu gom, các em cần phân loại theo hướng dẫn và tránh tiếp xúc với vật sắc nhọn hay rác nguy hiểm."
        },
        {
          "heading": "Ý nghĩa đối với cá nhân",
          "ideas": [
            "Giúp rèn nếp sống gọn gàng và ý thức trách nhiệm",
            "Ví dụ THCS Trương Định đổi rác lấy cây xanh"
          ],
          "model": "Tháng 9/2025, Trường THCS Trương Định tổ chức hoạt động đổi rác tái chế lấy cây xanh và sữa. Thông qua những việc như vậy, học sinh có cơ hội hiểu giá trị của việc phân loại rác và hình thành nếp sống tiết kiệm."
        },
        {
          "heading": "Ý nghĩa đối với cộng đồng",
          "ideas": [
            "Góp phần giảm ô nhiễm, xây dựng môi trường chung",
            "Ví dụ mô hình Nhà phân loại rác thân thiện ở Hà Nội"
          ],
          "model": "Báo Chính phủ ngày 23/6/2025 giới thiệu mô hình Nhà phân loại rác thân thiện dành cho thiếu nhi Thủ đô. Khi nhiều người cùng thực hành những thói quen tốt, việc giữ gìn môi trường trở thành trách nhiệm chung và được lan tỏa đến gia đình."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Phê phán xả rác, lãng phí, phá hoại cây xanh",
            "Tác hại cho cảnh quan và sức khỏe chung"
          ],
          "model": "Một số người vẫn vứt rác tùy tiện hoặc lãng phí nước, điện vì cho rằng hành động nhỏ của mình không đáng kể. Khi nhiều hành vi như thế lặp lại, môi trường chung bị ảnh hưởng và người khác phải bỏ thêm công sức để khắc phục."
        },
        {
          "heading": "Bài học và hành động",
          "ideas": [
            "Lập thói quen hằng ngày; tham gia hoạt động an toàn",
            "Nhắc bạn lịch sự, phối hợp gia đình, trường"
          ],
          "model": "Em sẽ giữ vệ sinh bàn học, mang bình nước riêng, hạn chế đồ nhựa dùng một lần và thực hiện các hướng dẫn phân loại rác. Em cũng sẽ nhắc bạn một cách lịch sự và tham gia những hoạt động chăm sóc môi trường do nhà trường tổ chức."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định trách nhiệm thiết thực",
            "Bắt đầu từ thói quen nhỏ"
          ],
          "model": "Bảo vệ môi trường là trách nhiệm được thể hiện bằng hành động. Khi mỗi người giữ gìn một góc nhỏ của không gian sống, chúng ta sẽ góp phần tạo nên một cộng đồng xanh, sạch và đáng sống hơn."
        }
      ]
    },
    {
      "id": "long-nhan-ai",
      "group": "positive",
      "grade": 8,
      "title": "Lòng nhân ái",
      "prompt": "Viết bài văn nghị luận về ý nghĩa của lòng nhân ái trong cuộc sống.",
      "sourceIds": [
        "tra-tien",
        "tu-thien"
      ],
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn từ tình người trong đời sống",
            "Khẳng định ý nghĩa nhân ái"
          ],
          "model": "Một lời động viên đúng lúc hay hành động giúp đỡ giản dị có thể đem đến niềm hi vọng cho người đang gặp khó khăn. Lòng nhân ái vì thế là phẩm chất đáng quý cần được vun đắp trong cuộc sống."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Lòng yêu thương, quan tâm con người",
            "Thể hiện qua sự tôn trọng, hỗ trợ trong khả năng"
          ],
          "model": "Lòng nhân ái là tình yêu thương, sự quan tâm và mong muốn giảm bớt khó khăn cho người khác. Phẩm chất ấy thể hiện qua những hành động chân thành, tôn trọng người được giúp đỡ."
        },
        {
          "heading": "Biểu hiện",
          "ideas": [
            "Quan tâm người thân, lắng nghe bạn, sẻ chia",
            "Hỗ trợ bằng việc vừa sức"
          ],
          "model": "Trong gia đình, ta có thể chia sẻ công việc với cha mẹ. Ở trường, việc lắng nghe một người bạn đang buồn, giúp bạn hiểu bài hoặc báo thầy cô khi bạn gặp nguy hiểm đều là biểu hiện của sự nhân ái."
        },
        {
          "heading": "Ý nghĩa đối với cá nhân",
          "ideas": [
            "Bồi dưỡng sự tử tế và niềm tin",
            "Ví dụ hai học sinh Lâm Đồng trả tiền nhặt được"
          ],
          "model": "VTV ngày 24/11/2025 đưa tin hai học sinh lớp 8 ở Lâm Đồng mang hơn 2,3 triệu đồng nhặt được đến công an để tìm chủ nhân. Hành động ấy thể hiện sự tôn trọng quyền lợi và quan tâm đến nỗi lo của người đánh rơi, đồng thời giúp các em rèn phẩm chất trung thực."
        },
        {
          "heading": "Ý nghĩa đối với cộng đồng",
          "ideas": [
            "Gắn kết cộng đồng, hỗ trợ người khó khăn",
            "Ví dụ chương trình gây quỹ của Trường Đức Trí"
          ],
          "model": "Theo Tuổi Trẻ ngày 17/11/2025, chương trình văn nghệ do học sinh, thầy cô và phụ huynh Trường Đức Trí tại Đà Nẵng thực hiện đã gây quỹ 140 triệu đồng giúp đồng bào vùng lũ. Sự đóng góp của nhiều người tạo ra nguồn hỗ trợ thiết thực và thắt chặt tình đoàn kết."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Phê phán thờ ơ, chế giễu, ích kỉ",
            "Hậu quả: người khó khăn cô độc, suy giảm lòng tin"
          ],
          "model": "Đáng tiếc, vẫn có người thờ ơ trước nỗi buồn của bạn bè hoặc biến khó khăn của người khác thành trò đùa. Những cách ứng xử ấy có thể gây tổn thương và làm mất đi sự tin tưởng trong các mối quan hệ."
        },
        {
          "heading": "Bài học và hành động",
          "ideas": [
            "Tập lắng nghe, giúp vừa sức, tôn trọng riêng tư",
            "Tham gia hoạt động thiện nguyện đáng tin cậy"
          ],
          "model": "Em sẽ quan tâm người thân, lắng nghe khi bạn cần chia sẻ và giúp đỡ bằng những việc phù hợp khả năng. Khi tham gia hoạt động thiện nguyện, em sẽ tìm hiểu cách tổ chức và tôn trọng sự riêng tư của người được giúp."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định giá trị của lòng nhân ái",
            "Sống biết quan tâm"
          ],
          "model": "Lòng nhân ái làm cho cuộc sống ấm áp hơn bằng những việc bình dị. Mỗi học sinh có thể góp phần vun đắp tình người ngay trong gia đình, lớp học và cộng đồng của mình."
        }
      ]
    },
    {
      "id": "se-chia-dong-cam",
      "group": "positive",
      "grade": 8,
      "title": "Sẻ chia và đồng cảm",
      "prompt": "Viết bài văn nghị luận về ý nghĩa của sự sẻ chia và đồng cảm trong đời sống.",
      "sourceIds": [
        "tu-thien",
        "tra-tien"
      ],
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Nêu nhu cầu được thấu hiểu",
            "Khẳng định giá trị sẻ chia, đồng cảm"
          ],
          "model": "Trong những lúc khó khăn, con người thường cần một người hiểu và sẵn lòng ở bên. Sự sẻ chia và đồng cảm giúp chúng ta xây dựng những mối quan hệ chân thành, tạo nên một cộng đồng biết quan tâm."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Đồng cảm: cố gắng hiểu cảm xúc, hoàn cảnh người khác",
            "Sẻ chia: thể hiện sự quan tâm bằng lời nói, thời gian hoặc hành động"
          ],
          "model": "Đồng cảm là cố gắng hiểu cảm xúc và hoàn cảnh của người khác. Sẻ chia là thể hiện sự quan tâm ấy bằng lời nói, thời gian hoặc việc làm phù hợp với nhu cầu của họ."
        },
        {
          "heading": "Biểu hiện",
          "ideas": [
            "Lắng nghe không chế giễu, hỏi bạn cần gì",
            "Giúp đỡ, chia sẻ công việc, hỗ trợ vật chất phù hợp"
          ],
          "model": "Khi bạn gặp khó khăn, ta có thể kiên nhẫn lắng nghe, hỏi bạn cần giúp gì và tránh phán xét vội vàng. Sự sẻ chia còn thể hiện khi các thành viên cùng đảm nhận công việc nhà hoặc hỗ trợ những người thiếu thốn."
        },
        {
          "heading": "Ý nghĩa đối với cá nhân",
          "ideas": [
            "Giúp hiểu người khác và rèn sự tử tế",
            "Ví dụ hai học sinh trả lại tiền nhặt được"
          ],
          "model": "Hai học sinh lớp 8 ở Lâm Đồng đã mang số tiền hơn 2,3 triệu đồng nhặt được đến công an để tìm chủ nhân, theo VTV ngày 24/11/2025. Sự quan tâm đến người có thể đang lo lắng vì mất tiền được thể hiện bằng một hành động cụ thể, giúp các em rèn sự trung thực và trách nhiệm."
        },
        {
          "heading": "Ý nghĩa đối với cộng đồng",
          "ideas": [
            "Giúp cộng đồng vượt khó, gắn kết",
            "Ví dụ Trường Đức Trí gây quỹ ủng hộ vùng lũ"
          ],
          "model": "Tuổi Trẻ ngày 17/11/2025 đưa tin Trường Đức Trí tổ chức văn nghệ gây quỹ 140 triệu đồng hỗ trợ đồng bào vùng lũ. Việc học sinh, giáo viên và phụ huynh cùng tham gia cho thấy sự sẻ chia có thể huy động nguồn lực và giúp cộng đồng thêm gắn bó."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Phê phán thờ ơ hoặc phán xét nỗi đau của người khác",
            "Hậu quả: tạo khoảng cách, tổn thương"
          ],
          "model": "Nếu chỉ nghĩ đến mình và xem nhẹ khó khăn của người khác, ta có thể vô tình làm họ thấy cô độc. Những lời chế giễu hoặc chia sẻ thông tin riêng tư khi chưa được phép còn gây thêm tổn thương."
        },
        {
          "heading": "Bài học và hành động",
          "ideas": [
            "Lắng nghe, hỏi trước khi giúp, giữ kín chuyện riêng",
            "Tìm người lớn hỗ trợ nếu vượt khả năng"
          ],
          "model": "Bản thân em sẽ chú ý lắng nghe và tôn trọng cảm xúc của bạn bè, hỏi ý kiến trước khi giúp, chia sẻ công việc trong gia đình. Với những tình huống nghiêm trọng, em sẽ tìm người lớn đáng tin cậy để hỗ trợ."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định vai trò của sẻ chia và đồng cảm",
            "Cam kết ứng xử tử tế"
          ],
          "model": "Sẻ chia và đồng cảm được nuôi dưỡng qua cách chúng ta đối xử với nhau mỗi ngày. Biết thấu hiểu và hành động phù hợp sẽ giúp tình bạn, gia đình và cộng đồng trở nên bền chặt hơn."
        }
      ]
    },
    {
      "id": "long-yeu-nuoc",
      "group": "positive",
      "grade": 8,
      "title": "Lòng yêu nước của thế hệ trẻ",
      "prompt": "Viết bài văn nghị luận về lòng yêu nước của thế hệ trẻ hiện nay.",
      "sourceIds": [
        "bien-dao",
        "pac-bo"
      ],
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn từ quê hương, lịch sử",
            "Khẳng định ý nghĩa yêu nước qua hành động"
          ],
          "model": "Quê hương, tiếng nói và những câu chuyện về các thế hệ đi trước góp phần hình thành trong mỗi người tình cảm đối với đất nước. Lòng yêu nước của thế hệ trẻ cần được vun đắp bằng hiểu biết và những hành động thiết thực."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Gắn bó, trân trọng quê hương, dân tộc",
            "Ý thức trách nhiệm đối với đất nước và cộng đồng"
          ],
          "model": "Lòng yêu nước là tình yêu, sự gắn bó với quê hương, đất nước và ý thức trách nhiệm đối với cộng đồng. Với người trẻ, tình cảm ấy có thể được thể hiện qua học tập, lao động, bảo vệ môi trường và gìn giữ giá trị văn hóa."
        },
        {
          "heading": "Biểu hiện",
          "ideas": [
            "Tìm hiểu lịch sử, trân trọng tiếng Việt, di sản",
            "Tuân thủ quy định chung, học tập và giúp cộng đồng"
          ],
          "model": "Học sinh có thể tìm hiểu lịch sử địa phương, đọc tư liệu đáng tin cậy, giữ gìn tiếng Việt và tôn trọng những di sản văn hóa. Học tập nghiêm túc và góp sức cho môi trường, cộng đồng cũng là những cách thể hiện tình yêu nước."
        },
        {
          "heading": "Ý nghĩa đối với cá nhân",
          "ideas": [
            "Giúp hiểu cội nguồn, bồi dưỡng trách nhiệm",
            "Ví dụ triển lãm ở THPT Hoàng Hoa Thám"
          ],
          "model": "Báo Quân đội nhân dân ngày 6/9/2025 đưa tin về triển lãm tư liệu biển đảo tại Trường THPT Hoàng Hoa Thám ở Đà Nẵng. Việc tìm hiểu tư liệu lịch sử giúp học sinh hiểu thêm về đất nước, từ đó nuôi dưỡng lòng tự hào có căn cứ và ý thức trách nhiệm."
        },
        {
          "heading": "Ý nghĩa đối với cộng đồng",
          "ideas": [
            "Gắn kết thế hệ, gìn giữ truyền thống",
            "Ví dụ thiếu nhi Hà Quảng tham quan Pác Bó"
          ],
          "model": "Báo Nhân Dân năm 2025 ghi nhận thiếu nhi Hà Quảng tham gia lễ dâng hương và triển lãm tại khu di tích Pác Bó. Các hoạt động giáo dục truyền thống tạo cơ hội để thế hệ trẻ hiểu công lao của người đi trước, củng cố tình cảm gắn bó và tinh thần cộng đồng."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Phê phán thờ ơ với di sản, thiếu ý thức chung",
            "Tránh biểu hiện cực đoan hoặc chia sẻ tin chưa kiểm chứng"
          ],
          "model": "Một số người chưa quan tâm tới lịch sử, làm hư hại cảnh quan hoặc chia sẻ thông tin chưa kiểm chứng về đất nước. Cách ứng xử ấy có thể làm giảm hiểu biết và ảnh hưởng tới môi trường sống chung. Lòng yêu nước cần đi cùng sự tỉnh táo và tôn trọng mọi người."
        },
        {
          "heading": "Bài học và hành động",
          "ideas": [
            "Học tập, tìm hiểu lịch sử, kiểm chứng thông tin",
            "Tham gia việc phù hợp lứa tuổi, giữ gìn di sản"
          ],
          "model": "Em sẽ chăm chỉ học tập, tìm hiểu những sự kiện lịch sử qua nguồn đáng tin cậy, giữ gìn tiếng Việt và thực hiện tốt các quy định ở trường. Em cũng có thể góp sức qua những hoạt động bảo vệ môi trường và tìm hiểu văn hóa địa phương."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định yêu nước thể hiện qua việc làm",
            "Liên hệ trách nhiệm bản thân"
          ],
          "model": "Lòng yêu nước lớn lên từ sự hiểu biết, tình cảm và trách nhiệm được thể hiện mỗi ngày. Mỗi học sinh hãy bắt đầu bằng việc học tập nghiêm túc, cư xử có trách nhiệm và trân trọng những giá trị của quê hương."
        }
      ]
    },
    {
      "id": "kien-tri",
      "group": "positive",
      "grade": 8,
      "title": "Sự kiên trì",
      "prompt": "Viết bài văn nghị luận về ý nghĩa của sự kiên trì trong cuộc sống.",
      "sourceIds": [
        "phuc",
        "hien"
      ],
      "sections": [
        {
          "heading": "Mở bài",
          "ideas": [
            "Dẫn từ việc học một kĩ năng cần thời gian",
            "Khẳng định kiên trì giúp tích lũy"
          ],
          "model": "Để viết đẹp, giải thành thạo một bài toán hay chơi tốt một nhạc cụ, con người đều cần thời gian luyện tập. Sự kiên trì là một phẩm chất quan trọng giúp chúng ta tiến bộ và đạt những mục tiêu có ý nghĩa."
        },
        {
          "heading": "Giải thích",
          "ideas": [
            "Bền bỉ thực hiện mục tiêu dù gặp trở ngại",
            "Biết thay đổi phương pháp khi chưa hiệu quả"
          ],
          "model": "Kiên trì là thái độ bền bỉ theo đuổi mục tiêu, không vội từ bỏ vì khó khăn nhất thời. Người kiên trì biết tự xem lại cách làm và điều chỉnh phương pháp để tiến gần hơn đến mục tiêu."
        },
        {
          "heading": "Biểu hiện",
          "ideas": [
            "Luyện tập đều đặn, làm đến nơi đến chốn",
            "Sửa lỗi, chia nhỏ nhiệm vụ"
          ],
          "model": "Trong học tập, sự kiên trì thể hiện ở việc ôn kiến thức từng ngày, tập giải dạng bài còn yếu và sửa những lỗi thường gặp. Khi công việc lớn, người học có thể chia thành từng bước vừa sức để duy trì tiến độ."
        },
        {
          "heading": "Ý nghĩa đối với cá nhân",
          "ideas": [
            "Giúp tích lũy năng lực, xây dựng sự tự tin",
            "Ví dụ Trần Gia Phúc học đều mỗi ngày"
          ],
          "model": "Theo Báo Huế ngày nay ngày 2/8/2025, Trần Gia Phúc duy trì việc học đều đặn và đạt 29,25 điểm tổ hợp B00 trong kì thi tốt nghiệp THPT 2025. Câu chuyện cho thấy sự tích lũy lâu dài có thể góp phần nâng cao năng lực và đem lại kết quả tốt."
        },
        {
          "heading": "Ý nghĩa đối với cộng đồng",
          "ideas": [
            "Tạo động lực và sự tin cậy trong tập thể",
            "Ví dụ một nữ sinh duy trì thành tích hai mùa thi"
          ],
          "model": "Báo Hà Tĩnh từng đưa tin một nữ sinh đạt giải Nhất quốc gia môn Địa lí hai năm liên tiếp. Những tấm gương bền bỉ có thể truyền cảm hứng cho người xung quanh. Trong hoạt động tập thể, người biết kiên trì hoàn thành phần việc cũng giúp nhóm có thêm sự tin cậy."
        },
        {
          "heading": "Phản đề",
          "ideas": [
            "Phê phán làm việc tùy hứng, bỏ dở liên tục",
            "Hậu quả: khó tích lũy và giữ cam kết"
          ],
          "model": "Một số người dễ hào hứng khi bắt đầu nhưng thường xuyên bỏ dở khi gặp trở ngại. Thói quen ấy khiến công sức đã bỏ ra khó tạo thành kết quả. Tuy nhiên, việc lựa chọn mục tiêu mới khi có căn cứ phù hợp cũng là một cách tự điều chỉnh cần thiết."
        },
        {
          "heading": "Bài học và hành động",
          "ideas": [
            "Lập mục tiêu vừa sức, theo dõi bước nhỏ",
            "Điều chỉnh phương pháp, nghỉ ngơi hợp lí"
          ],
          "model": "Em sẽ chia mục tiêu học tập thành những bước cụ thể, luyện tập đều đặn và ghi lại tiến bộ. Khi gặp bài khó, em sẽ thử cách khác, hỏi thầy cô hoặc bạn bè và quay lại thực hành sau khi đã hiểu thêm."
        },
        {
          "heading": "Kết bài",
          "ideas": [
            "Khẳng định ý nghĩa kiên trì",
            "Liên hệ rèn luyện hằng ngày"
          ],
          "model": "Những tiến bộ bền vững thường được hình thành từ các cố gắng nhỏ lặp lại mỗi ngày. Biết kiên trì và linh hoạt trong cách làm, mỗi học sinh có thể từng bước phát triển khả năng của mình."
        }
      ]
    }
  ]
};

WRITING_DATA.topics.push(...[{"id": "g9-wb-tri-hoan", "grade": 9, "group": "negative", "title": "Khắc phục thói quen trì hoãn việc học", "prompt": "Viết bài văn nghị luận đề xuất giải pháp khắc phục thói quen trì hoãn việc học của học sinh.", "sections": [{"heading": "Mở bài", "ideas": ["Giới thiệu thói quen trì hoãn trong học tập.", "Khẳng định cần thay đổi bằng giải pháp khả thi."], "model": "Một bài tập bị dời sang ngày mai có thể trở thành nhiều bài tập chưa hoàn thành vào cuối tuần. Trong đời sống học sinh, trì hoãn việc học là vấn đề cần được nhìn nhận nghiêm túc và khắc phục bằng những thay đổi cụ thể."}, {"heading": "Giải thích", "ideas": ["Trì hoãn là chậm bắt đầu hoặc hoàn thành nhiệm vụ dù biết việc chậm trễ có thể gây bất lợi.", "Phân biệt với nghỉ ngơi có kế hoạch."], "model": "Trì hoãn việc học là việc liên tục dời nhiệm vụ học tập dù biết mình có thể gặp khó khăn vì sự chậm trễ ấy. Nghỉ ngơi đúng lúc để phục hồi sức lực khác với việc né tránh nhiệm vụ cần làm."}, {"heading": "Thực trạng", "ideas": ["Nêu biểu hiện: sát hạn mới làm bài, mở điện thoại thay vì bắt đầu ôn tập.", "Dùng nghiên cứu 437 học sinh THPT trong kho bằng chứng; không suy rộng thành tỉ lệ học sinh lớp 9."], "model": "Một số học sinh chỉ mở sách khi sắp kiểm tra hoặc liên tục chuyển sang xem điện thoại trong giờ tự học. Nghiên cứu đăng trên Tạp chí Khoa học Trường Đại học Sư phạm Hà Nội năm 2023 với 437 học sinh THPT tại Nghệ An ghi nhận mối tương quan giữa mức độ nghiện điện thoại thông minh và trì hoãn học tập. Kết quả gợi ý cần quan tâm đến việc quản lí sự chú ý, nhưng chưa chứng minh quan hệ nhân quả."}, {"heading": "Nguyên nhân", "ideas": ["Chủ quan: sợ sai, nhiệm vụ quá lớn, thiếu kế hoạch.", "Khách quan: thông báo điện thoại, môi trường thiếu yên tĩnh."], "model": "Nhiều bạn ngại bắt đầu vì bài khó hoặc chưa biết chia nhiệm vụ thành từng bước. Những thông báo liên tục và môi trường học thiếu tập trung cũng có thể khiến việc bắt đầu trở nên khó khăn hơn."}, {"heading": "Hậu quả", "ideas": ["Thiếu thời gian sửa lỗi, kiến thức tích lũy không đều.", "Áp lực sát hạn, ảnh hưởng nhiệm vụ nhóm."], "model": "Khi dồn bài đến sát hạn, học sinh có ít thời gian kiểm tra và sửa lỗi. Kiến thức dễ bị hổng, áp lực tăng lên. Nếu nhiệm vụ thuộc về cả nhóm, sự chậm trễ còn ảnh hưởng đến tiến độ của các thành viên khác."}, {"heading": "Phản đề", "ideas": ["Nêu giá trị của việc học đều đặn.", "Dẫn chứng về học sinh học đều mỗi ngày trong kho bằng chứng."], "model": "Trái lại, những học sinh duy trì việc học đều đặn có thêm cơ hội nhận ra điểm yếu và củng cố kiến thức. Bài báo Huế ngày nay ngày 2/8/2025 giới thiệu một học sinh đạt 29,25 điểm khối B00 nhờ quá trình học tập đều đặn. Thành tích ấy minh họa giá trị của việc tích lũy lâu dài. Tuy vậy, mỗi học sinh cần lựa chọn nhịp học phù hợp với sức khỏe và hoàn cảnh của mình."}, {"heading": "Giải pháp", "ideas": ["Bản thân: chia nhiệm vụ, đặt giờ bắt đầu, tắt thông báo, kiểm tra tiến độ cuối ngày.", "Gia đình: thống nhất thời gian học và nghỉ, hỗ trợ không làm thay.", "Nhà trường: chia mốc nộp, phản hồi từng bước.", "Đánh giá hiệu quả bằng số nhiệm vụ hoàn thành đúng hạn."], "model": "Trước hết, học sinh nên chia bài khó thành các nhiệm vụ nhỏ, đặt giờ bắt đầu và để điện thoại ngoài tầm tay khi cần tập trung. Sau mỗi buổi học, ta có thể đánh dấu phần đã hoàn thành và điều chỉnh kế hoạch ngày tiếp theo. Gia đình nên cùng con thống nhất giờ học và nghỉ ngơi, tạo không gian yên tĩnh. Giáo viên có thể chia bài tập dài thành các mốc nhỏ và phản hồi kịp thời. Sau một tuần, học sinh tự kiểm tra số nhiệm vụ hoàn thành đúng hạn để biết cách làm nào phù hợp."}, {"heading": "Kết bài", "ideas": ["Khẳng định cần thay đổi thói quen.", "Cam kết hành động cụ thể."], "model": "Khắc phục trì hoãn cần sự kiên trì và cách tổ chức công việc hợp lí. Em sẽ bắt đầu từ việc hoàn thành một nhiệm vụ nhỏ đúng giờ mỗi ngày, từng bước xây dựng thói quen học tập chủ động."}], "sourceIds": ["dien-thoai", "phuc"]}, {"id": "g9-wb-khoc", "grade": 9, "group": "literary", "title": "Khóc Dương Khuê – chủ đề và nghệ thuật", "prompt": "Dựa vào ngữ liệu Khóc Dương Khuê trong Thi Vận, viết bài văn phân tích chủ đề và những nét đặc sắc nghệ thuật của đoạn thơ.", "sections": [{"heading": "Mở bài", "ideas": ["Giới thiệu Nguyễn Khuyến, Khóc Dương Khuê.", "Nêu chủ đề tình bạn và nét nghệ thuật nổi bật."], "model": "Khóc Dương Khuê của Nguyễn Khuyến là lời tâm sự khi mất đi một người bạn tri âm. Qua đoạn thơ từ tin bạn mất đến những kỉ niệm và nỗi trống vắng, tác giả thể hiện tình bạn sâu nặng bằng giọng thơ chân thành, ngôn ngữ gần gũi và hình thức song thất lục bát giàu nhạc điệu."}, {"heading": "Khái quát", "ideas": ["Xác định hoàn cảnh cảm xúc trong ngữ liệu.", "Theo dõi mạch cảm xúc: đau buồn, hồi tưởng, cô đơn."], "model": "Đoạn thơ được tổ chức theo dòng hồi tưởng của người ở lại. Tin dữ mở ra những kỉ niệm gắn bó, rồi từ quá khứ ấm áp, cảm xúc trở về hiện tại thiếu vắng người bạn thân."}, {"heading": "Chủ đề: nỗi đau mất bạn", "ideas": ["Phân tích “Bác Dương thôi đã thôi rồi”.", "Lí giải từ “thôi” lặp lại và “man mác”, “ngậm ngùi”."], "model": "Lời mở đầu “Bác Dương thôi đã thôi rồi” nghe như tiếng thốt lên nghẹn ngào. Cách lặp từ “thôi” vừa gợi sự bàng hoàng vừa diễn tả sự bất lực trước mất mát. Trong câu “Nước mây man mác ngậm ngùi lòng ta”, nỗi buồn dường như lan ra cả không gian. Cảnh vật trở thành nơi gửi gắm tâm trạng của người ở lại."}, {"heading": "Chủ đề: tình bạn tri âm", "ideas": ["Phân tích những kỉ niệm đăng khoa, cùng thưởng rượu, bàn văn.", "Chỉ ra sự gắn bó trong đời sống tinh thần."], "model": "Những hồi ức về thuở đăng khoa, những lần cùng đi chơi, thưởng rượu và bàn văn cho thấy hai người đã chia sẻ nhiều niềm vui trong cuộc sống. Câu “Có khi bàn soạn câu văn” gợi một tình bạn được vun đắp từ sự đồng điệu trong tâm hồn và sở thích. Vì thế, mất bạn cũng là mất đi người có thể sẻ chia những điều quý giá ấy."}, {"heading": "Chủ đề: khoảng trống hiện tại", "ideas": ["Phân tích “Rượu ngon không có bạn hiền” và “Viết đưa ai, ai biết mà đưa”.", "Lí giải sự mất ý nghĩa của thú vui từng chia sẻ."], "model": "Trở về hiện tại, nhà thơ nhận ra những thú vui quen thuộc đã mất đi ý nghĩa. “Rượu ngon không có bạn hiền” cho thấy giá trị của chén rượu nằm ở sự sẻ chia. Câu hỏi “Viết đưa ai, ai biết mà đưa” bộc lộ nỗi cô đơn khi người hiểu mình đã không còn. Nỗi đau hiện lên qua những việc rất bình dị."}, {"heading": "Nghệ thuật", "ideas": ["Cặp lục bát mở đầu, các khổ song thất lục bát và vị trí biến thể.", "Điệp từ, điệp cấu trúc, câu hỏi tu từ; giọng tâm tình.", "Gắn mỗi thủ pháp với hiệu quả biểu đạt."], "model": "Thể thơ với cặp lục bát mở đầu và các khổ song thất lục bát tạo điều kiện cho cảm xúc vận động linh hoạt. Những cấu trúc “Cũng có lúc”, “Có khi” nối tiếp các kỉ niệm, còn sự lặp lại từ “ai” trong câu hỏi về việc gửi thơ làm nổi bật khoảng trống tinh thần. Cách xưng hô bác – tôi và lời thơ gần với lời trò chuyện khiến tiếng khóc mang vẻ chân thực, thân thiết."}, {"heading": "Đánh giá", "ideas": ["Khái quát sự thống nhất giữa chủ đề và nghệ thuật.", "Nêu ý nghĩa của tình bạn tri âm."], "model": "Nhờ sự kết hợp giữa hồi ức cụ thể và lời thơ giàu cảm xúc, tình bạn hiện lên qua những trải nghiệm có thật trong thế giới của tác phẩm. Nỗi đau mất bạn đồng thời giúp người đọc nhận ra giá trị của sự thấu hiểu và sẻ chia."}, {"heading": "Kết bài", "ideas": ["Khẳng định giá trị nội dung và nghệ thuật."], "model": "Đoạn thơ để lại ấn tượng bởi tình bạn chân thành và cách biểu đạt nỗi đau sâu lắng. Đọc Khóc Dương Khuê, ta thêm trân trọng những người bạn biết lắng nghe, đồng cảm và đồng hành cùng mình."}], "sourceIds": []}]);

// Học liệu lớp 7: dàn ý theo đề cương đã đọc; bài mẫu mới biên soạn.
WRITING_DATA.topics.push(...[{"id": "g7-wb-co-giao", "grade": 7, "title": "Biểu cảm về cô giáo", "prompt": "Viết bài văn biểu cảm về một cô giáo để lại ấn tượng sâu sắc trong em.", "group": "expressive", "sourceIds": [], "sections": [{"heading": "Mở bài", "ideas": ["Giới thiệu cô giáo và hoàn cảnh gặp gỡ.", "Nêu tình cảm chủ đạo."], "model": "Trong những năm đi học, người tôi nhớ nhất là cô giáo dạy tôi năm lớp Sáu. Tôi luôn biết ơn cô vì đã giúp tôi tự tin hơn khi học tập."}, {"heading": "Biểu cảm về ngoại hình", "ideas": ["Chọn nét ngoại hình, giọng nói hoặc ánh mắt đáng nhớ.", "Kết hợp miêu tả với cảm xúc."], "model": "Tôi nhớ giọng nói chậm rãi của cô mỗi khi giảng bài. Khi chúng tôi chưa hiểu, cô thường mỉm cười rồi kiên nhẫn giải thích. Nụ cười ấy khiến tôi bớt ngại khi đặt câu hỏi."}, {"heading": "Biểu cảm về tính cách", "ideas": ["Nêu phẩm chất qua việc làm cụ thể.", "Bộc lộ tình cảm và bài học."], "model": "Tôi quý nhất sự kiên nhẫn của cô. Có lần một bạn làm sai bài, cô hỏi bạn đã suy nghĩ như thế nào rồi hướng dẫn từng bước. Nhìn cách cô lắng nghe, tôi học được cách tôn trọng người khác."}, {"heading": "Biểu cảm về kỉ niệm", "ideas": ["Kể ngắn gọn hoàn cảnh và diễn biến.", "Nêu cảm xúc lúc ấy và khi nhớ lại."], "model": "Một lần nhận điểm thấp, tôi buồn đến mức không muốn mở vở. Cô ngồi cạnh, chỉ cho tôi những chỗ cần sửa và khuyên tôi thử lại. Khi tự giải được bài, tôi vui đến mức muốn khoe với cô ngay. Đến nay, tôi vẫn nhớ cảm giác được cô tin tưởng."}, {"heading": "Biểu cảm trực tiếp", "ideas": ["Bày tỏ lòng biết ơn.", "Nêu vai trò của cô đối với bản thân."], "model": "Tôi biết ơn cô vì đã giúp tôi hiểu rằng một lần làm sai không quyết định khả năng của mình. Tôi mong có dịp kể với cô về những tiến bộ của tôi."}, {"heading": "Kết bài", "ideas": ["Khẳng định tình cảm.", "Nêu mong muốn hoặc việc làm."], "model": "Tôi sẽ luôn trân trọng những giờ học cùng cô. Tôi muốn tiếp tục cố gắng và đối xử kiên nhẫn với mọi người như cô đã từng làm với chúng tôi."}]}, {"id": "g7-wb-thong-diep", "grade": 7, "title": "Đoạn văn nêu thông điệp", "prompt": "Từ truyện Sư tử và chuột, viết đoạn văn 5–7 câu nêu thông điệp em tâm đắc và việc làm cụ thể.", "group": "paragraph", "sourceIds": [], "sections": [{"heading": "Nêu thông điệp", "ideas": ["Nêu thông điệp bằng một câu."], "model": "Từ truyện Sư tử và chuột, em tâm đắc với thông điệp hãy biết giúp đỡ người khác và trân trọng sự giúp đỡ mình nhận được."}, {"heading": "Lí giải", "ideas": ["Dựa vào hai sự việc tha chuột và cứu sư tử.", "Giải thích ý nghĩa."], "model": "Sư tử đã tha mạng cho chuột dù không tin chuột có thể giúp mình. Khi sư tử gặp nạn, chuột giữ lời hứa và cắn đứt dây trói."}, {"heading": "Liên hệ và khẳng định", "ideas": ["Nêu việc làm cụ thể.", "Khẳng định ý nghĩa."], "model": "Em sẽ giúp bạn khi bạn gặp khó khăn trong học tập. Khi được giúp đỡ, em sẽ cảm ơn và tìm cách đáp lại bằng việc làm phù hợp. Em tin rằng sự quan tâm chân thành giúp mọi người thêm gắn bó."}]}, {"id": "g7-wb-su-viec", "grade": 7, "title": "Biểu cảm về một sự việc", "prompt": "Viết bài văn biểu cảm về một lần em được bạn giúp đỡ.", "group": "expressive", "sourceIds": [], "sections": [{"heading": "Mở bài", "ideas": ["Giới thiệu sự việc và cảm xúc."], "model": "Tôi vẫn nhớ lần quên mang áo mưa vào một buổi tan học. Sự giúp đỡ của một người bạn hôm ấy khiến tôi rất xúc động."}, {"heading": "Hoàn cảnh và cảm xúc ban đầu", "ideas": ["Miêu tả hoàn cảnh ngắn gọn.", "Nêu tâm trạng."], "model": "Mưa mỗi lúc một lớn, sân trường vắng dần. Tôi đứng dưới mái hiên, lo không biết làm thế nào để về nhà."}, {"heading": "Diễn biến và cảm xúc", "ideas": ["Chọn chi tiết đáng nhớ.", "Bộc lộ cảm xúc gắn với chi tiết."], "model": "Một người bạn đến cạnh tôi và rủ tôi đi chung áo mưa. Hai đứa đi chậm để tránh những vũng nước. Tôi thấy nhẹ nhõm và cảm động vì bạn đã để ý đến mình."}, {"heading": "Ý nghĩa sự việc", "ideas": ["Nêu suy nghĩ khi nhớ lại.", "Liên hệ việc làm."], "model": "Sau hôm đó, tôi chú ý hơn đến những bạn cần giúp đỡ. Tôi hiểu rằng đôi khi một lời hỏi han đúng lúc cũng có thể khiến người khác bớt lo lắng."}, {"heading": "Kết bài", "ideas": ["Khẳng định cảm xúc và ý nghĩa."], "model": "Tôi luôn nhớ buổi chiều mưa ấy với lòng biết ơn. Tôi mong mình cũng có thể đem đến cho người khác sự an tâm như bạn đã dành cho tôi."}]}]);
