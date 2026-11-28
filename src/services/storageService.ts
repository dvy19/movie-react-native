import AsyncStorage from "@react-native-async-storage/async-storage";


// defining the key for the async storage
// value will be the fact object



// an object
const storageService = {

    saveCountry: async (country:string) => {
        try {
            await AsyncStorage.setItem(
                "country",
                JSON.stringify(country)
            );
        } catch (error) {
            console.log("Error saving fact:", error);
        }
    },

    getCountry: async () => {
        try {
            const data = await AsyncStorage.getItem("country");

            if (data === null) {
                return null;
            }

            return JSON.parse(data);

        } catch (error) {
            console.log("Error getting fact:", error);
            return null;
        }
    },

};

export default storageService;