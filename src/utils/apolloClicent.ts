import {ApolloClient, HttpLink, InMemoryCache} from "@apollo/client";

export const URI = 'server.notes.wuchuheng.com'

const apolloClient = new ApolloClient({
    link: new HttpLink({ uri: `https://${URI}/graphql` }),
    cache: new InMemoryCache()
});

export default apolloClient;
