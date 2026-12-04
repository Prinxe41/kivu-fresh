const db=require('../config/database');
exports.query=(sql,params=[])=>db.execute(sql,params);
exports.dashboard=async(user)=>{
 const role=user.role;
 const [stats]=await db.query(`SELECT (SELECT COUNT(*) FROM users WHERE role='fisher') fishers,(SELECT COUNT(*) FROM users WHERE role='buyer') buyers,(SELECT COUNT(*) FROM cooperatives) cooperatives,(SELECT COUNT(*) FROM catches) catches,(SELECT COALESCE(SUM(weight_kg),0) FROM catches) kg,(SELECT COUNT(*) FROM orders) orders,(SELECT COUNT(*) FROM orders WHERE status='completed') completed,(SELECT COUNT(*) FROM storage_facilities) facilities`);
 const [recent]=await db.query('SELECT c.id,c.species,c.weight_kg,c.location,c.catch_date,c.verification_status,u.name fisher_name FROM catches c JOIN users u ON u.id=c.fisher_id ORDER BY c.created_at DESC LIMIT 8');
 const [unread]=await db.execute('SELECT COUNT(*) n FROM notifications WHERE user_id=? AND is_read=0',[user.id]);
 return {stats:stats[0],recent,unread:unread[0].n};
};
