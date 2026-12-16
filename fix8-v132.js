// Bổ sung học liệu và chú thích; giữ nguyên ID và chỉ số câu hỏi cũ.
(()=>{
const get=id=>window.BANK.find(b=>b.grade===8&&b.id===id);
for(const id of ['vinh-khoa','tien-si-giay','hoi-tay','tu-trao'])get(id).form='Thất ngôn bát cú Đường luật';
get('sam-thai-thu').form='Thất ngôn tứ tuyệt Đường luật';
get('nam-moi').form='Thất ngôn tứ tuyệt (bốn khổ trích)';
get('g8-lai-tan').form='Thất ngôn tứ tuyệt (nguyên tác)';
get('tam-dai').glossary='Tam thiên tự (三千字): tam (三) là ba, thiên (千) là nghìn, tự (字) là chữ. Nhan đề nghĩa là ba nghìn chữ, tên sách dùng để học chữ Hán. Phân biệt thiên (千: nghìn) với thiên (天: trời), tự (字: chữ) với tự (自: tự mình).';
const add=(id,type,question,options,answer,explanation,level='Thông hiểu')=>get(id).qs.push({kind:'single',type,question,options,answer,explanation,level,refs:[]});
const P='Đọc hiểu thơ', T='Thi Vận – Thể thơ, vần, nhịp', R='Đọc hiểu truyện';
add('g8-lai-tan',P,'Chi tiết nào trong bản tóm lược cho thấy người đứng đầu nhà giam vi phạm nhiệm vụ của mình?',['Ngày ngày đánh bạc','Chong đèn làm việc công','Áp giải phạm nhân','Nhận xét về thái bình'],0,'Người đứng đầu nhà giam ngày ngày đánh bạc, trái với trách nhiệm quản lí nhà giam.');
add('g8-lai-tan',P,'Vì sao lời nhận xét thái bình ở cuối bài có sắc thái mỉa mai?',['Vì đối lập với những biểu hiện tiêu cực đã kể','Vì ca ngợi cảnh vật yên tĩnh','Vì giải thích cách áp giải phạm nhân','Vì phủ nhận mọi sự việc ở đầu bài'],0,'Lời nhận xét bề ngoài tích cực tương phản với những hành vi tiêu cực của bộ máy cai trị.');
add('g8-hai-kich',R,'Chỉ dẫn “Hạ giọng” góp phần thể hiện điều gì?',['Sự tự tin tăng lên','Sự bối rối khi bị nhắc đến khoản nợ','Sự tức giận vì mất áo','Sự vui mừng vì được trả tiền'],1,'Người chủ hạ giọng sau khi bị nhắc hóa đơn, bộc lộ sự bối rối và mất vẻ oai phong.');
add('g8-hai-kich',R,'Sự thay đổi cách xưng hô từ “ngài” sang “ông” có tác dụng gì?',['Cho thấy người chủ đã trả tiền','Cho thấy người giúp việc đổi nghề','Làm lộ sự háo danh của người chủ','Khẳng định chiếc áo không đẹp'],2,'Sự thay đổi đột ngột làm lộ khoảng cách giữa vẻ sang trọng muốn thể hiện và thực tế chưa trả tiền áo.');
add('g8-ca-dao',P,'Bài ca dao được tổ chức theo thể thơ nào?',['Lục bát','Thất ngôn bát cú','Ngũ ngôn','Thơ tự do'],0,'Bốn dòng lần lượt có 6, 8, 6, 8 tiếng.','Nhận biết');
add('g8-ca-dao',P,'Chi tiết nào tạo bất ngờ ở cuối bài?',['Mèo trèo cây cau','Mèo hỏi thăm chuột','Chuột đi chợ đường xa','Chuột mua đồ làm giỗ cha mèo'],3,'Lời đáp chuyển từ hỏi thăm sang chuyện làm giỗ cha mèo, tạo sắc thái giễu nhại bất ngờ.');
add('g8-ca-dao',P,'Việc để mèo và chuột nói năng, đi chợ như người có tác dụng gì?',['Tạo tình huống đối đáp sinh động','Xác định thời gian lịch sử','Giải thích tập tính sinh học','Miêu tả chính xác địa hình'],0,'Nhân hóa giúp xây dựng tình huống đối đáp sinh động và chuyển tải tiếng cười dân gian.');
for(const id of ['vinh-khoa','tien-si-giay','hoi-tay','tu-trao','sam-thai-thu']){const b=get(id);const n=id==='sam-thai-thu'?4:8;add(id,T,'Dựa vào số dòng và số tiếng mỗi dòng, xác định thể thơ của văn bản.',['Thất ngôn tứ tuyệt Đường luật','Thất ngôn bát cú Đường luật','Lục bát','Song thất lục bát'],n===4?0:1,`Văn bản có ${n} dòng, mỗi dòng bảy tiếng; thuộc ${b.form.toLowerCase()}.`,'Nhận biết');}
// Câu nhiều lựa chọn: giới hạn phạm vi rõ ràng, tránh phương án đúng ngoài phạm vi.
const q=get('vinh-khoa').qs[8];q.question='Chọn tất cả nhận định đúng về cách khắc họa sĩ tử và quan trường trong hai câu thực (câu 3–4).';q.options[2]='Hai câu thực trực tiếp nêu chu kì ba năm tổ chức khoa thi.';q.explanation='Đúng: hình ảnh sĩ tử lôi thôi, quan trường ậm ọe và phép đối giữa hai hình ảnh. Chu kì ba năm nằm ở câu 1, không nằm trong hai câu thực.';
})();
