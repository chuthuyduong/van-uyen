// Bảng mục từ đã đối chiếu theo trang in trong bản PDF cung cấp từ lần rà soát trước.
// Chỉ gắn nguồn với mục từ tương ứng, không suy ra rằng toàn bộ câu hỏi đã được kiểm chứng.
const DICTIONARY_SOURCES = {
  '英雄': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt, in lần 9 (2003), tr. 7, mục anh hùng'],
  '結': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 487, mục kết (nghĩa 5: ra quả)'],
  '結果': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 487, mục kết quả'],
  '科名': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 503, mục khoa danh'],
  '理': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 565, mục lí lẽ (đối chiếu nghĩa trong tổ hợp)'],
  '里長': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 566, mục lí trưởng'],
  '人才': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 711, mục nhân tài'],
  '煩複': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 779, mục phiền phức','Đào Duy Anh, Hán Việt từ điển (1932), tr. 118, mục 煩複'],
  '煩': ['Thiều Chửu, Hán Việt tự điển (2009), tr. 450, mục 煩'],
  '複': ['Thiều Chửu, Hán Việt tự điển (2009), tr. 753, mục 複'],
  '官': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 799–800, mục quan, quan trường'],
  '觀': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 799–800, mục quan điểm, quan sát (đối chiếu nghĩa trong tổ hợp)'],
  '士': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 857, mục sĩ'],
  '士子': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 857, mục sĩ tử'],
  '太守': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 910, mục thái thú'],
  '昇平': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 919, mục thăng bình (dẫn đến thanh bình)','Đào Duy Anh, Hán Việt từ điển (1932), tr. 377, mục 昇平'],
  '天下': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 940, mục thiên hạ'],
  '土公': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 949, mục thổ công'],
  '自嘲': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 1077, mục tự trào'],
  '爵': ['Hoàng Phê (chủ biên), Từ điển tiếng Việt (2003), tr. 1079, mục tước']
};
(()=>{
const append=q=>{
 const seen=new Set((q.refs||[]).map(r=>r.label));
 for(const r of (q.refs||[]).slice()){
  // Chỉ dùng khóa chính xác từ đường dẫn tra chữ Hán đã có.
  let term;
  try{const u=new URL(r.url);if(u.hostname!=='hvdic.thivien.net')continue;term=decodeURIComponent(u.pathname.split('/').pop());}catch{continue}
  for(const label of DICTIONARY_SOURCES[term]||[])if(!seen.has(label)){q.refs.push({label,url:'',sourceType:'print',term});seen.add(label)}
 }
};
window.BANK.forEach(b=>b.qs.forEach(append));
EXAMS.forEach(e=>e.questions.forEach(append));
})();
