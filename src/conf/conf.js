// // conf/conf.js

// const conf = {
//     appwriteUrl:String(import.meta.env.VITE_APPWRITE_URL),        // e.g. "https://cloud.appwrite.io/v1"
//     appwriteProjectId:String(import.meta.env.VITE_APPWRITE_PROJECT_ID), // your Appwrite Project ID
//     appwriteDatabaseId:String(import.meta.env.VITE_APPWRITE_DATABASE_ID), // (optional) if you use Database
//     appwriteCollectionId:String(import.meta.env.VITE_APPWRITE_COLLECTION_ID), // (optional) if you use Collection
//     appwriteBucketId:String(import.meta.env.VITE_APPWRITE_BUCKET_ID), // (optional) if you use Storage
// };

// export default conf;




// conf/conf.js
const conf = {
    appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteCollectionId: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
    appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
};

export default conf;
