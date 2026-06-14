const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const gql = require('graphql-tag');

const port = process.env.PORT || 4000;

const typeDefs = gql`
  type Query {
    hello: String
  }
`;

const resolvers = {
  Query: {
    hello: () => 'Hello world Web Server2 !!!',
  },
};

async function startServer() {
  const app = express();

  const server = new ApolloServer({ typeDefs, resolvers });

  await server.start();

  app.use('/api', express.json(), expressMiddleware(server));

  app.get('/', (req, res) => {
    res.send('Hello world Web Server2 !!!~~');
  });

  app.listen({ port }, () =>
    console.log(
      `GraphQL Server running at http://localhost:${port}/api`
    )
  );
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
});