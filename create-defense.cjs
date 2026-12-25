const path = require('node:path');
const fs = require('node:fs');
const pptxgen = require('pptxgenjs');
const QRCode = require('qrcode');
const profile = require('./profile.json');

async function main() {
  const site = process.argv[2] || profile.publicUrl || '';
  if (site && !/^https?:\/\//i.test(site)) throw new Error('Use a public HTTP(S) URL');
  const photo = process.argv[3] || (profile.photo ? path.join(__dirname,profile.photo) : '');
  if (photo && !fs.existsSync(photo)) throw new Error('Photo file not found');
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.title = 'Портфолио карьерного достижения — Александр Савельев';
  const s = pptx.addSlide();
  s.background = {color:'F4F7FA'};
  const rect = (x,y,w,h,fill,line=fill,dashType) => s.addShape(pptx.ShapeType.rect,{x,y,w,h,fill:{color:fill},line:{color:line,dashType}});
  const text = (content,x,y,w,h,options={}) => s.addText(content,{x,y,w,h,margin:0,fontFace:'Arial',fontSize:16,color:'192839',valign:'mid',...options});
  rect(0,0,13.333,.12,'244C72');
  text('ЗАЩИТА ИНДИВИДУАЛЬНОГО ПРОЕКТА',.66,.57,9,.33,{fontSize:13,bold:true,charSpacing:2,color:'244C72'});
  text('Портфолио карьерного достижения',.66,1,12,.6,{fontSize:31,bold:true});
  rect(.66,2.05,2.65,3.6,'E7EFF7','B2C5D8',photo?undefined:'dash');
  if (photo) s.addImage({path:photo,x:.66,y:2.525,w:2.65,h:2.65,altText:'Фотография Александра Савельева'});
  else text('Место для\nпортретной фотографии',.89,3.31,2.19,.88,{align:'center',fontSize:14,color:'4D5D70'});
  text('Савельев Александр\nМихайлович',3.69,2.2,5.6,1.15,{fontSize:27,bold:true});
  text('ЮУрГТК · Челябинск · ТМ-263/К',3.69,3.55,5.6,.38,{fontSize:16,color:'244C72',bold:true});
  text('15.02.16 Технология машиностроения',3.69,4.02,5.6,.4,{fontSize:15});
  text('На сайте: резюме, обучение, карьерный план,\nпроекты и рекомендации.',3.69,4.68,5.6,.72,{fontSize:14,color:'4D5D70'});
  rect(9.57,2.05,3.12,3.6,'FFFFFF','D0DCE7');
  text('Открыть портфолио',9.75,2.29,2.76,.3,{fontSize:14,bold:true,align:'center'});
  if (site) {
    const data = await QRCode.toDataURL(site,{width:700,margin:4,errorCorrectionLevel:'M'});
    s.addImage({data,x:10.085,y:2.78,w:2.09,h:2.09,altText:'QR-код со ссылкой на портфолио'});
    text('Перейти на сайт ↗',9.78,5.05,2.7,.33,{fontSize:13,bold:true,align:'center',color:'244C72',hyperlink:{url:site}});
  } else {
    rect(10.085,2.78,2.09,2.09,'F4F7FA','B2C5D8','dash');
    text('Место для\nQR-кода',10.2,3.38,1.86,.72,{align:'center',fontSize:15,color:'4D5D70'});
    text('Ссылка на опубликованный сайт',9.7,5.01,2.86,.38,{fontSize:11,align:'center',color:'4D5D70'});
  }
  rect(.66,6.55,12.03,.014,'BDCBD9');
  text('2026  /  ИНДИВИДУАЛЬНЫЙ ПРОЕКТ',.66,6.76,8,.28,{fontSize:11,bold:true,color:'4D5D70',charSpacing:1});
  await pptx.writeFile({fileName:path.join(__dirname,'defense-slide.pptx')});
}
main().catch(err=>{ console.error(err); process.exitCode=1; });
