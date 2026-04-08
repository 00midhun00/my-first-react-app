import { Client, ID, Databases, Query } from "appwrite";

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;

const client = new Client()
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject(PROJECT_ID);

const database = new Databases(client);

export const updateSearchcount = async (searchTerm, movie) => {
    try {
        // Switch listRows -> listDocuments
        const result = await database.listDocuments(DATABASE_ID, TABLE_ID, [
            Query.equal('searchTerm', searchTerm)
        ]);

        if (result.documents && result.documents.length > 0) {
            const doc = result.documents[0];

            // Switch updateRow -> updateDocument
            await database.updateDocument(DATABASE_ID, TABLE_ID, doc.$id, {
                count: doc.count + 1,
            });
        } else {
            // Switch createRow -> createDocument
            await database.createDocument(DATABASE_ID, TABLE_ID, ID.unique(), {
                searchTerm,
                count: 1,
                movie_id: String(movie.id),
                poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            });
        }
    } catch (e) {
        console.error("Appwrite Logic Error:", e.message);
    }
};



export const getTrendingMovies = async () => {
    try{
        const result = await database.listDocuments(DATABASE_ID,TABLE_ID,
        [
            Query.limit(5),
            Query.orderDesc("count"),
        ])
        console.log(result);
        return result.documents;

    }catch(e){
        console.log(e);

    }
}