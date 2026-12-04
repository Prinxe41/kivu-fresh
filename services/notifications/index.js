const db=require('../../config/database');
exports.create=async(userId,title,message,type='info',link=null)=>db.execute('INSERT INTO notifications(user_id,title,message,type,link) VALUES(?,?,?,?,?)',[userId,title,message,type,link]);
exports.broadcast=async(title,message,type='announcement')=>{const [users]=await db.query('SELECT id FROM users WHERE is_active=1');for(const u of users)await exports.create(u.id,title,message,type);};
