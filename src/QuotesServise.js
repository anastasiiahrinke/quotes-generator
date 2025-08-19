export const QuotesServise = async () => {
    try {
        const response = await fetch("https://api.quotable.io/random");
        if (!response.ok){
            throw new Error("Network response was not ok.");
        }

        const data = await response.json();

        return {
            quote: data.content,
            author: data.author
        };

    } catch(error) {
        console.error("Error fetching quote:", error); 
        throw error;
    }
}
