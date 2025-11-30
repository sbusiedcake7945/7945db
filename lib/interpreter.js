const fs = require('fs');
const path = require('path');

class Interpreter7945 {
    constructor() {
        this.generatedCode = '';
        this.currentDatabasePath = './database.7945db'; // Varsayılan yol
    }

    /**
     * database.7945d'yi okuyup database.js'e çevirir
     */
    compile7945dToJS(databasePath = './database.7945db') {
        try {
            this.currentDatabasePath = databasePath;
            
            const sourcePath = path.join(__dirname, '../database.7945d');
            const targetPath = path.join(__dirname, 'database.js');
            
            const content = fs.readFileSync(sourcePath, 'utf8');
            console.log('🔧 database.7945d → database.js çevriliyor...');
            
            // .7945d'yi JavaScript'e çevir
            const jsCode = this.convert7945dToJavaScript(content);
            
            // database.js dosyasını oluştur
            fs.writeFileSync(targetPath, jsCode, 'utf8');
            console.log('✅ database.js oluşturuldu!');
            
            return true;
        } catch (error) {
            console.error('❌ Çeviri hatası:', error.message);
            return false;
        }
    }

    /**
     * .7945d kodunu JavaScript'e çevir
     */
    convert7945dToJavaScript(content) {
        let jsCode = `// Otomatik olarak database.7945d'den çevrildi
const fs = require('fs');
const crypto = require('crypto');

class Database7945 {
    constructor() {
        this.tables = {};
        this.currentFile = null;
        this.history = [];
    }

    // === TEMEL METODLAR ===
    file(filePath) {
        if (!filePath.endsWith('.7945db')) {
            throw new Error('Geçersiz dosya uzantısı. .7945db dosyası gerekiyor.');
        }
        this.currentFile = filePath;
        if (fs.existsSync(filePath)) {
            this.loadFromFile(filePath);
        } else {
            this.saveToFile();
        }
        return this;
    }

    add(options) {
        if (!this.currentFile) throw new Error('Önce database dosyası belirtin');
        switch (options.type) {
            case 'table': this.addTable(options.name); break;
            case 'variable': this.addVariable(options.table, options.name, options.value, options.cstm_value); break;
        }
        this.saveToFile();
        return this;
    }

    get(options) {
        const table = options.table;
        const name = options.name;
        if (this.tables[table] && this.tables[table].variables[name]) {
            return this.tables[table].variables[name].value;
        }
        throw new Error(\`Değişken bulunamadı: \${table}.\${name}\`);
    }

    set(table, name, value) {
        if (this.tables[table] && this.tables[table].variables[name]) {
            this.tables[table].variables[name].value = value;
            this.saveToFile();
            return this;
        }
        throw new Error(\`Değişken bulunamadı: \${table}.\${name}\`);
    }

    show() {
        console.log('\\\\n=== 7945 DATABASE ===');
        for (const tableName in this.tables) {
            console.log(\`\\\\n\${tableName}:\`);
            const table = this.tables[tableName];
            for (const varName in table.variables) {
                console.log(\`  \${varName}: \${table.variables[varName].value}\`);
            }
        }
        console.log('\\\\n=====================\\\\n');
        return this;
    }

    addTable(name) {
        if (!this.tables[name]) {
            this.tables[name] = { variables: {} };
        }
    }

    addVariable(table, name, valueType, customValue = "none") {
        if (!this.tables[table]) this.addTable(table);
        const value = customValue !== "none" ? customValue : 
                     valueType === 'num' ? 0 : 
                     valueType === 'bool' ? false : "";
        this.tables[table].variables[name] = { value: value, type: valueType };
    }

    saveToFile() {
        if (!this.currentFile) return;
        const data = { tables: this.tables, metadata: { created: new Date().toISOString() } };
        const encrypted = this.encryptData(JSON.stringify(data));
        fs.writeFileSync(this.currentFile, encrypted, 'binary');
    }

    loadFromFile(filePath) {
        try {
            const encrypted = fs.readFileSync(filePath, 'binary');
            const decrypted = this.decryptData(encrypted);
            const data = JSON.parse(decrypted);
            this.tables = data.tables || {};
        } catch (error) {
            this.tables = {};
        }
    }

    encryptData(data) {
        const key = crypto.createHash('sha256').update('7945db-secret').digest();
        const iv = crypto.randomBytes(16);
        const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
        let encrypted = cipher.update(data, 'utf8', 'binary');
        encrypted += cipher.final('binary');
        return iv.toString('binary') + encrypted;
    }

    decryptData(encrypted) {
        try {
            const key = crypto.createHash('sha256').update('7945db-secret').digest();
            const iv = Buffer.from(encrypted.substring(0, 16), 'binary');
            const data = encrypted.substring(16);
            const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
            let decrypted = decipher.update(data, 'binary', 'utf8');
            decrypted += decipher.final('utf8');
            return decrypted;
        } catch (error) {
            throw new Error('Database dosyası okunamıyor');
        }
    }

    // === DATABASE.7945d'DEN ÇEVRİLEN FONKSİYONLAR ===\n\n`;

        // .7945d fonksiyonlarını JavaScript'e çevir
        jsCode += this.parse7945dFunctions(content);
        
        jsCode += `\n}\n\nmodule.exports = Database7945;`;
        
        return jsCode;
    }

    /**
     * .7945d fonksiyonlarını parse et ve JavaScript'e çevir
     */
    parse7945dFunctions(content) {
        let jsFunctions = '';
        const lines = content.split('\n');
        let currentFunc = null;

        for (const line of lines) {
            const trimmed = line.trim();

            // db.import satırlarını değiştir
            if (trimmed.includes('require"$CURRENT_DATABASE_PATH"')) {
                continue; // Bu satırı atla, zaten file() metodu var
            }

            // func başlangıcı
            if (trimmed.startsWith('func.') && trimmed.includes('=[')) {
                const funcName = this.extractFunctionName(trimmed);
                currentFunc = funcName;
                jsFunctions += `    // ${funcName} fonksiyonu\n`;
                jsFunctions += `    ${this.convertFuncNameToJS(funcName)}(args = {}) {\n`;
                jsFunctions += `        console.log('🔧 ${funcName} çalıştırılıyor:', args);\n`;
            }

            // name.func bulma - fonksiyon gövdesini oluştur
            if (currentFunc && trimmed.includes('name.func')) {
                const actualFuncName = this.extractFuncName(trimmed);
                jsFunctions += this.generateFunctionBody(actualFuncName);
            }

            // func sonu
            if (trimmed === '];' && currentFunc) {
                jsFunctions += `    }\n\n`;
                currentFunc = null;
            }
        }

        return jsFunctions;
    }

    extractFunctionName(line) {
        const match = line.match(/func\.([^.]+)/);
        return match ? match[1] : 'unknown';
    }

    extractFuncName(line) {
        const match = line.match(/name\.func\s*=\s*"([^"]+)"/);
        return match ? match[1] : 'unknown';
    }

    convertFuncNameToJS(funcName) {
        return funcName.replace(/\.(\w)/g, (_, letter) => letter.toUpperCase());
    }

    generateFunctionBody(funcName) {
        switch (funcName) {
            case 'list.all.tables':
                return `        return Object.keys(this.tables);\n`;
            
            case 'get.table.info':
                return `        const table = this.tables[args.tableName];\n        if (!table) throw new Error('Tablo bulunamadı');\n        return {\n            variableCount: Object.keys(table.variables || {}).length,\n            created: table.created || 'unknown'\n        };\n`;
            
            case 'read.variable':
                return `        return this.get({ table: args.tableName, name: args.varName });\n`;
            
            case 'list.table.variables':
                return `        const table = this.tables[args.tableName];\n        if (!table) throw new Error('Tablo bulunamadı');\n        return Object.keys(table.variables);\n`;
            
            case 'search.database':
                return `        const results = [];\n        for (const tableName in this.tables) {\n            const table = this.tables[tableName];\n            for (const varName in table.variables) {\n                const value = table.variables[varName].value.toString();\n                if (value.includes(args.searchTerm)) {\n                    results.push({ table: tableName, variable: varName, value: value });\n                }\n            }\n        }\n        return results;\n`;
            
            case 'database.statistics':
                return `        return {\n            tableCount: Object.keys(this.tables).length,\n            totalVariables: Object.values(this.tables).reduce((sum, table) => sum + Object.keys(table.variables).length, 0)\n        };\n`;
            
            default:
                return `        return { executed: '${funcName}', args: args };\n`;
        }
    }
}

module.exports = Interpreter7945;