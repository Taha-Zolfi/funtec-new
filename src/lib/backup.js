// Only content tables are portable. Passwords, permissions, OTPs, and sessions
// are deliberately excluded from a downloadable content backup.
export const backupTables={
 product:'products',productTranslation:'product_translations',news:'news',newsTranslation:'news_translations',
 service:'services',serviceTranslation:'service_translations',customer:'customers',pageContent:'PageContent',
};
export function quoteIdentifier(value){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(value))throw new Error('Invalid identifier');return `"${value}"`;}
export function validateBackup(payload){
 if(payload?.meta?.app!=='funtec-admin'||payload?.meta?.version!==2||!payload.data||typeof payload.data!=='object'||Array.isArray(payload.data))throw new Error('Use a Funtec version 2 content backup');
 if(Object.keys(payload.data).some(key=>!Object.hasOwn(backupTables,key)))throw new Error('Unsupported backup table');
 let count=0;
 for(const rows of Object.values(payload.data)){
  if(!Array.isArray(rows))throw new Error('Invalid backup rows');
  count+=rows.length;
  for(const row of rows)if(!row||typeof row!=='object'||Array.isArray(row)||!Number.isSafeInteger(row.id)||row.id<1)throw new Error('Each backup row needs a positive integer id');
 }
 if(count>20000)throw new Error('Backup exceeds 20,000 rows; use database-native tooling');
 return payload.data;
}
