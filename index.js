const Interpreter7945 = require('./lib/interpreter');

// Modül yüklenince otomatik olarak .7945d'yi database.js'e çevir
const interpreter = new Interpreter7945();

// Varsayılan database yolu ile compile et
interpreter.compile7945dToJS('./database.7945db');

// Oluşturulan database.js'i yükle
const Database7945 = require('./lib/database');

function createDatabase() {
    return new Database7945();
}

// İstersek farklı database yolu ile de compile edebiliriz
createDatabase.compileWithPath = (dbPath) => {
    interpreter.compile7945dToJS(dbPath);
    // Cache'i temizle ve yeniden yükle
    delete require.cache[require.resolve('./lib/database')];
    return createDatabase;
};

module.exports = createDatabase;