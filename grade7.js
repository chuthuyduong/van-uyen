// Ngữ liệu tự biên soạn theo phạm vi đề cương HK I lớp 7.
const VC7='Văn Các – Đọc hiểu', VN7='Văn Ngữ – Tiếng Việt';
(()=>{
const s=(type,level,question,options,answer,explanation,kind='single')=>({type,level,question,options,answer,explanation,kind,refs:[]});
const v=(q,o,a,e,l='Thông hiểu',k='single')=>s(VC7,l,q,o,a,e,k);
const n=(q,o,a,e,l='Nhận biết',k='single')=>s(VN7,l,q,o,a,e,k);
const w=(question,model,criteria)=>({...v(question,[],true,'Đối chiếu câu trả lời với các tiêu chí; chấp nhận cách diễn đạt tương đương.','Vận dụng','written'),model,criteria});
const b=(id,title,theme,text,qs)=>({id:'g7-'+id,grade:7,semester:1,genre:'Truyện',title,theme,icon:'📖',source:'Ngữ liệu tự biên soạn dành cho luyện tập, không trích từ tác phẩm đã xuất bản.',text,qs});
window.BANK.push(
b('ao-mua','Chiếc áo mưa','Sự quan tâm giữa bạn bè',`Tan học, trời đổ mưa. Tôi đứng dưới mái hiên, nhìn những bạn đã được đón về. An vẫn đứng cạnh tôi. Bạn có hai chiếc áo mưa trong cặp. An đưa tôi một chiếc và nói: “Cậu mặc đi, mai trả cũng được!” Tôi ngập ngừng vì hôm qua mình vừa giận An. Bạn vẫn mỉm cười. Trên đường về, tôi nghĩ đến lời nói nóng nảy của mình. Sáng hôm sau, tôi trả áo và xin lỗi An.`,[
v('Truyện được kể theo ngôi nào?',['Thứ nhất','Thứ ba','Thứ hai','Không xác định'],0,'Người kể xưng “tôi”, trực tiếp tham gia sự việc.','Nhận biết'),
v('Chọn lời nhân vật được dẫn trực tiếp.',['Cậu mặc đi, mai trả cũng được!','An vẫn đứng cạnh tôi.','Bạn vẫn mỉm cười.','Tôi trả áo và xin lỗi An.'],0,'Đây là lời An nói với người kể, được đặt trong ngoặc kép.','Nhận biết'),
v('Chi tiết nào trực tiếp cho thấy An quan tâm bạn?',['An đưa tôi một chiếc áo mưa','Trời đổ mưa','Tôi đứng dưới mái hiên','Tôi giận An'],0,'An chủ động chia sẻ áo mưa để bạn có thể về nhà.'),
v('Chủ đề phù hợp nhất là gì?',['Sự quan tâm và bao dung trong tình bạn','Thời tiết mùa mưa','Cách bảo quản áo mưa','Việc tan học'],0,'Các sự việc cho mượn áo và xin lỗi cùng làm nổi bật tình bạn biết quan tâm, tha thứ.'),
v('Sắp xếp sự việc theo trình tự kể.',['Tôi xin lỗi An','An cho mượn áo','Trời đổ mưa','Tôi nghĩ về lời nói nóng nảy'],[2,1,3,0],'Mưa → cho mượn áo → suy nghĩ → xin lỗi.','Thông hiểu','order'),
w('Viết 5–7 câu nêu một thông điệp từ truyện và việc em có thể làm.','Em tâm đắc với thông điệp hãy biết quan tâm và bao dung với bạn bè. An vẫn giúp bạn dù hai người vừa giận nhau. Việc làm ấy giúp người kể nhận ra lỗi của mình. Em sẽ chủ động giúp bạn khi bạn gặp khó khăn. Nếu có mâu thuẫn, em sẽ bình tĩnh trò chuyện và xin lỗi khi mình sai. Những việc đó giúp tình bạn trở nên bền chặt.',['Nêu thông điệp phù hợp','Lí giải bằng chi tiết truyện','Nêu việc làm cụ thể','Đủ 5–7 câu, diễn đạt mạch lạc']),
n('Trong “Bạn có hai chiếc áo mưa”, số từ là gì?',['Bạn','hai','chiếc','áo mưa'],1,'Hai chỉ số lượng xác định của áo mưa.'),
n('Trong “An vẫn đứng cạnh tôi”, “vẫn” bổ sung ý nghĩa gì?',['Thời gian tương lai','Sự tiếp diễn','Phủ định','Cầu khiến'],1,'Vẫn bổ sung ý nghĩa tiếp diễn cho động từ đứng.','Thông hiểu'),
n('Trong “Tôi vừa giận An”, phó từ “vừa” bổ sung ý nghĩa gì?',['Thời gian','Mức độ','Số lượng','Hướng'],0,'Vừa biểu thị thời gian xảy ra chưa lâu của hành động giận.','Thông hiểu')]),
b('hat-giong','Những hạt giống','Kiên trì và trách nhiệm',`Bà giao cho Linh ba hạt đậu. Linh gieo chúng vào một chiếc chậu nhỏ. Vài ngày sau, đất vẫn im lìm. Linh định bỏ chậu cây nhưng bà bảo: “Cháu hãy chăm sóc thêm nhé!” Mỗi sáng, Linh đều tưới nước. Một tuần sau, hai mầm xanh nhú lên. Linh vui lắm, còn dành một góc sân cho chậu cây.`,[
v('Ai là nhân vật chính?',['Bà','Linh','Hai mầm xanh','Người kể'],1,'Các sự việc xoay quanh quá trình Linh gieo và chăm sóc hạt đậu.','Nhận biết'),
v('Dấu hiệu nào xác định ngôi kể thứ ba?',['Người kể gọi nhân vật là Linh và không xưng tôi','Có lời thoại của bà','Có ba hạt đậu','Có mốc thời gian'],0,'Người kể giấu mình và gọi tên nhân vật.','Nhận biết'),
v('Chi tiết nào cho thấy Linh kiên trì sau lời khuyên?',['Mỗi sáng, Linh đều tưới nước.','Bà giao ba hạt đậu.','Đất vẫn im lìm.','Linh định bỏ chậu cây.'],0,'Việc tưới nước đều đặn thể hiện sự kiên trì.'),
v('Chủ đề nào phù hợp nhất?',['Giá trị của sự kiên trì trong chăm sóc và thực hiện công việc','Các loại hạt đậu','Cách trang trí sân','Thời gian một tuần'],0,'Diễn biến từ muốn bỏ cuộc đến chăm sóc và thấy mầm xanh làm nổi bật sự kiên trì.'),
w('Nhận xét sự thay đổi của Linh và nêu căn cứ.','Ban đầu Linh thiếu kiên nhẫn, định bỏ chậu cây khi chưa thấy mầm. Sau lời khuyên của bà, Linh tưới nước mỗi sáng. Sự thay đổi ấy cho thấy Linh biết lắng nghe và kiên trì hơn.',['Nêu sự thay đổi','Dẫn chi tiết trước và sau','Nhận xét phù hợp']),
n('Chọn các số từ trong những cụm được trích.',['ba','một','vài','mỗi','hai'],[0,1,2,4],'Ba, một, hai chỉ lượng xác định; vài chỉ lượng ước chừng. Mỗi là phó từ đi kèm danh từ sáng.','Nhận biết','find'),
n('“Vài” trong “vài ngày” thuộc nhóm nào?',['Số từ chỉ lượng ước chừng','Số từ chỉ thứ tự','Phó từ chỉ mức độ','Danh từ đơn vị'],0,'Vài chỉ số lượng ngày không xác định chính xác.'),
n('“Hãy” trong lời bà bổ sung ý nghĩa gì cho “chăm sóc”?',['Cầu khiến','Phủ định','Kết quả','Mức độ'],0,'Hãy biểu thị lời khuyên, yêu cầu thực hiện hành động.','Thông hiểu'),
n('“Lắm” trong “Linh vui lắm” bổ sung ý nghĩa gì?',['Mức độ','Hướng','Số lượng','Thứ tự'],0,'Lắm đứng sau tính từ vui, biểu thị mức độ cao.','Thông hiểu')]),
b('thu-vien','Cuốn sách trả muộn','Trung thực và trách nhiệm',`Nam mượn hai cuốn sách ở thư viện. Đến ngày trả, em chưa tìm được cuốn thứ hai. Nam định nói rằng mình đã trả đủ. Nhưng khi gặp cô thủ thư, em kể thật sự việc và xin thêm thời gian tìm sách. Cô đồng ý. Chiều ấy, Nam tìm được sách dưới ngăn bàn. Hôm sau, em mang sách đến trả và cảm ơn cô.`,[
v('Chi tiết nào thể hiện Nam trung thực?',['Em kể thật sự việc và xin thêm thời gian tìm sách.','Nam mượn hai cuốn sách.','Cô đồng ý.','Sách nằm dưới ngăn bàn.'],0,'Nam lựa chọn nói thật dù ban đầu định che giấu.'),
v('Phương án nào là thông điệp, thay vì chủ đề?',['Hãy trung thực và có trách nhiệm với việc mình làm.','Sự trung thực và trách nhiệm','Việc mượn sách thư viện','Nam trả sách muộn'],0,'Thông điệp là lời nhắn gửi người đọc; chủ đề là vấn đề trung tâm.'),
v('Chọn hai phẩm chất có căn cứ ở hành động cuối truyện.',['Trung thực','Có trách nhiệm','Kiêu ngạo','Vô tâm'],[0,1],'Nam nói thật và tìm sách để trả, thể hiện trung thực và trách nhiệm.','Thông hiểu','multi'),
w('Viết 5–7 câu rút ra bài học nhận thức từ truyện.','Em nhận ra cần trung thực khi mắc lỗi. Nam từng định che giấu việc chưa trả đủ sách. Tuy nhiên, em đã nói thật và được cô thủ thư giúp đỡ. Việc tìm lại sách cho thấy Nam có trách nhiệm với lời hứa. Em sẽ thừa nhận lỗi của mình và chủ động sửa chữa. Đó là cách giữ gìn niềm tin của người khác.',['Nêu bài học','Lí giải bằng chi tiết','Liên hệ bản thân','Đủ 5–7 câu']),
n('“Hai” trong “cuốn thứ hai” chỉ gì?',['Thứ tự','Số lượng ước chừng','Mức độ','Thời gian'],0,'Hai đứng trong tổ hợp thứ hai, xác định thứ tự cuốn sách.'),
n('“Chưa” trong “chưa tìm được” bổ sung ý nghĩa gì?',['Phủ định','Cầu khiến','Mức độ','Hướng'],0,'Chưa phủ định việc tìm được sách tính đến thời điểm nói.','Thông hiểu'),
n('“Đã” trong “đã trả đủ” bổ sung ý nghĩa gì?',['Thời gian','Số lượng','Hướng','Cầu khiến'],0,'Đã biểu thị hành động được nói đến như xảy ra trước thời điểm kể.','Thông hiểu'),
n('“Được” trong “tìm được sách” biểu thị gì?',['Kết quả','Thứ tự','Cầu khiến','Số lượng'],0,'Trong ngữ cảnh này, được biểu thị kết quả của việc tìm sách.','Thông hiểu')])
);
})();
// Bản kể lại tiếng Việt từ truyện ngụ ngôn Aesop; câu chữ do nhóm học liệu biên soạn.
(()=>{
const add=(id,title,theme,source,url,text,items)=>window.BANK.push({id:'g7-'+id,grade:7,semester:1,genre:'Truyện',icon:'📖',title,theme,source,url,text,qs:items.map(([type,level,question,options,answer,explanation])=>({type,level,question,options,answer,explanation,kind:'single',refs:[]}))});
add('su-tu-chuot','Sư tử và chuột','Lòng nhân hậu và sự biết ơn','Aesop, bản kể lại theo bản dịch tiếng Anh của George Fyler Townsend, Three Hundred Æsop’s Fables (1867).','https://en.wikisource.org/wiki/Three_Hundred_%C3%86sop%27s_Fables/The_Lion_and_the_Mouse',`Một con chuột chạy qua mặt sư tử đang ngủ. Sư tử bắt lấy chuột. Chuột van xin: “Xin hãy tha cho tôi, có ngày tôi sẽ giúp ngài!” Sư tử bật cười nhưng vẫn thả chuột. Ít lâu sau, sư tử bị thợ săn trói bằng dây thừng. Nghe tiếng gầm, chuột chạy đến, cắn đứt dây và cứu được sư tử.`,[
[VC7,'Nhận biết','Ai là hai nhân vật trung tâm?',['Sư tử và thợ săn','Sư tử và chuột','Chuột và thợ săn','Người kể và chuột'],1,'Hai nhân vật chi phối cả sự việc tha mạng và cứu mạng.'],
[VC7,'Thông hiểu','Chi tiết nào thể hiện chuột giữ lời?',['Chuột chạy qua mặt sư tử','Sư tử bật cười','Chuột cắn đứt dây cứu sư tử','Thợ săn trói sư tử'],2,'Chuột thực hiện lời hứa giúp sư tử khi có cơ hội.'],
[VC7,'Thông hiểu','Chủ đề nào bao quát hai sự việc chính?',['Sức mạnh của thợ săn','Cách thoát khỏi dây trói','Đời sống loài chuột','Giá trị của lòng nhân hậu và sự biết ơn'],3,'Sư tử tha chuột, chuột cứu lại sư tử: hai hành động tương ứng làm rõ chủ đề.'],
[VC7,'Thông hiểu','Vì sao tiếng cười của sư tử có ý nghĩa trong kết cấu truyện?',['Tạo sự tương phản với việc chuột cứu sư tử về sau','Cho thấy sư tử đã biết mình sẽ bị bắt','Chứng minh chuột không giữ lời','Giải thích cách thợ săn đặt bẫy'],0,'Sự tương phản giữa thái độ ban đầu và kết quả về sau làm nổi bật khả năng giúp đỡ của kẻ nhỏ bé.'],
[VN7,'Nhận biết','Trong “Một con chuột”, từ nào là số từ?',['con','chuột','một','con chuột'],2,'Một chỉ số lượng xác định.'],
[VN7,'Thông hiểu','“Vẫn” trong “vẫn thả chuột” bổ sung ý nghĩa gì?',['Phủ định','Tiếp diễn, duy trì hành động bất chấp điều vừa nêu','Thứ tự','Mức độ'],1,'Vẫn đi với động từ thả, biểu thị sự duy trì quyết định dù sư tử bật cười.'],
[VN7,'Thông hiểu','“Được” trong “cứu được sư tử” biểu thị gì?',['Hướng','Cầu khiến','Kết quả','Số lượng'],2,'Được cho biết hành động cứu đã đạt kết quả.']]);
add('tho-rua','Thỏ và rùa','Kiên trì và tránh chủ quan','Aesop, bản kể lại theo bản dịch tiếng Anh của Thomas James, An Argosy of Fables, mục The Hare and the Tortoise.','https://en.wikisource.org/wiki/An_argosy_of_fables/%C3%86sop',`Thỏ chế giễu rùa vì đi chậm. Hai con vật quyết định thi chạy. Rùa cứ tiến về phía đích, còn thỏ nghĩ mình sẽ dễ dàng thắng nên nằm ngủ. Khi thỏ tỉnh dậy, rùa đã đến đích trước.`,[
[VC7,'Nhận biết','Truyện được kể theo ngôi nào?',['Thứ nhất','Thứ hai','Thứ ba','Luân phiên thứ nhất và thứ ba'],2,'Người kể giấu mình, gọi nhân vật là thỏ và rùa.'],
[VC7,'Thông hiểu','Căn cứ nào cho thấy thỏ chủ quan?',['Thỏ nghĩ mình sẽ dễ dàng thắng nên nằm ngủ','Rùa tiến về đích','Hai con vật thi chạy','Rùa đi chậm'],0,'Thỏ đánh giá quá cao lợi thế của mình và ngừng cố gắng.'],
[VC7,'Thông hiểu','Cặp chi tiết nào làm nổi bật sự đối lập về thái độ?',['Thỏ chế giễu – rùa đi chậm','Hai con vật thi chạy – thỏ tỉnh dậy','Rùa cứ tiến – thỏ nằm ngủ','Rùa đến đích – rùa đi chậm'],2,'Hai hành động đối lập trực tiếp trong cuộc đua thể hiện kiên trì và chủ quan.'],
[VC7,'Thông hiểu','Đâu là thông điệp phù hợp?',['Cuộc thi chạy giữa hai con vật','Hãy kiên trì và đừng chủ quan trước lợi thế của mình','Sự đối lập giữa kiên trì và chủ quan','Rùa thắng thỏ'],1,'Thông điệp hướng người đọc tới bài học ứng xử; phương án ba là chủ đề.'],
[VN7,'Nhận biết','“Hai” trong “Hai con vật” là gì?',['Số từ chỉ thứ tự','Phó từ','Danh từ đơn vị','Số từ chỉ số lượng xác định'],3,'Hai xác định số lượng con vật.'],
[VN7,'Thông hiểu','“Cứ” trong “Rùa cứ tiến” bổ sung ý nghĩa gì?',['Tiếp diễn','Phủ định','Kết quả','Mức độ'],0,'Cứ bổ sung ý nghĩa tiếp diễn cho tiến.'],
[VN7,'Thông hiểu','“Đã” trong “rùa đã đến đích” bổ sung ý nghĩa gì?',['Cầu khiến','Thời gian','Số lượng','Hướng'],1,'Đã cho biết việc đến đích xảy ra trước thời điểm thỏ tỉnh dậy.']]);
})();
