const QRCode=require('qrcode');
exports.dataUrl=async id=>QRCode.toDataURL(`${process.env.APP_URL||'http://localhost:3000'}/trace/${id}`,{width:300,margin:2});
