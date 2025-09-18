const { poolPromise } = require('../config/db');

exports.login = async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ success: false, message: 'Username and password are required.' });
    }
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('username1', username)
            .input('password1', password)
            .execute('proc_userlogin');
        if (result.recordset.length > 0) {
            res.json({ success: true, user: result.recordset[0] });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials or inactive user.' });
        }
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
