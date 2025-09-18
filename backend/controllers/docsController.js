const { sql, poolPromise } = require('../config/db');

exports.searchContainerByNumber = async (req, res) => {
  try {
    const contnoRaw = req.query.contno;
    if (!contnoRaw || typeof contnoRaw !== 'string') {
      return res.status(400).json({ success: false, message: 'Query parameter contno is required.' });
    }
    const contno = contnoRaw.trim();
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input('contno', sql.VarChar(50), contno)
      .execute('proc_search_cont_fordoc2');

    return res.json({ success: true, count: result.recordset.length, data: result.recordset });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Database error', error: err.message });
  }
};

exports.searchClientDocuments = async (req, res) => {
  try {
    const username = req.query.username;
    if (!username || typeof username !== 'string') {
      return res.status(400).json({ success: false, message: 'Query parameter username is required.' });
    }

    const pool = await poolPromise;
    const result = await pool
      .request()
      .input('user1', sql.VarChar(100), username.trim())
      .execute('proc_clientsearchby');

    // The stored procedure returns multiple result sets
    // First result set: Document data
    // Second result set: Client info (PARTY_NAME, MARKET, DESTINATION)
    const documents = result.recordsets[0] || [];
    const clientInfo = result.recordsets[1]?.[0] || {};

    return res.json({ 
      success: true, 
      count: documents.length, 
      data: documents,
      clientInfo: clientInfo
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Database error', error: err.message });
  }
};

exports.searchByInvoice = async (req, res) => {
  try {
    const invno = typeof req.query.invno === 'string' ? req.query.invno.trim() : '';
    const username = typeof req.query.username === 'string' ? req.query.username.trim() : '';
    if (!invno) {
      return res.status(400).json({ success: false, message: 'Query parameter invno is required.' });
    }
    if (!username) {
      return res.status(400).json({ success: false, message: 'Query parameter username is required.' });
    }

    const pool = await poolPromise;
    const result = await pool
      .request()
      .input('invno1', sql.VarChar(100), invno)
      .input('user1', sql.VarChar(100), username)
      .execute('proc_clientsearchbyinv');

    const documents = result.recordsets?.[0] || result.recordset || [];
    const clientInfo = result.recordsets?.[1]?.[0] || {};

    return res.json({ success: true, count: documents.length, data: documents, clientInfo });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Database error', error: err.message });
  }
};

exports.searchByPO = async (req, res) => {
  try {
    const pono = typeof req.query.pono === 'string' ? req.query.pono.trim() : '';
    const username = typeof req.query.username === 'string' ? req.query.username.trim() : '';
    if (!pono) {
      return res.status(400).json({ success: false, message: 'Query parameter pono is required.' });
    }
    if (!username) {
      return res.status(400).json({ success: false, message: 'Query parameter username is required.' });
    }

    const pool = await poolPromise;
    const result = await pool
      .request()
      .input('PONo1', sql.VarChar(100), pono)
      .input('user1', sql.VarChar(100), username)
      .execute('proc_clientsearchbypo');

    const documents = result.recordsets?.[0] || result.recordset || [];
    const clientInfo = result.recordsets?.[1]?.[0] || {};

    return res.json({ success: true, count: documents.length, data: documents, clientInfo });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Database error', error: err.message });
  }
};

exports.searchByDraftBL = async (req, res) => {
  try {
    const draftbl = typeof req.query.draftbl === 'string' ? req.query.draftbl.trim() : '';
    const username = typeof req.query.username === 'string' ? req.query.username.trim() : '';
    if (!draftbl) {
      return res.status(400).json({ success: false, message: 'Query parameter draftbl is required.' });
    }
    if (!username) {
      return res.status(400).json({ success: false, message: 'Query parameter username is required.' });
    }

    const pool = await poolPromise;
    const result = await pool
      .request()
      .input('draftbl1', sql.VarChar(100), draftbl)
      .input('user1', sql.VarChar(100), username)
      .execute('proc_clientsearchbybl');

    const documents = result.recordsets?.[0] || result.recordset || [];
    const clientInfo = result.recordsets?.[1]?.[0] || {};

    return res.json({ success: true, count: documents.length, data: documents, clientInfo });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Database error', error: err.message });
  }
};