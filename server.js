import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

// 1. Data (stored in memory)
let employees = [
  { id: 1, name: 'John Doe', position: 'Software Engineer' },
  { id: 2, name: 'Jane Smith', position: 'Project Manager' },
  { id: 3, name: 'Alice Johnson', position: 'UX Designer' }
];

let nextId = 4;

// 2. Schema Definition
const typeDefs = `#graphql
  type Employee {
    id: ID!
    name: String!
    position: String!
  }

  type Query {
    employees: [Employee]
    employee(id: ID!): Employee
  }

  type Mutation {
    addEmployee(name: String!, position: String!): Employee
    updateEmployee(id: ID!, name: String!, position: String!): Employee
    deleteEmployee(id: ID!): Employee
  }
`;

// 3. Resolvers
const resolvers = {
  Query: {
    employees: () => employees,

    employee: (_, { id }) =>
      employees.find(emp => emp.id === Number(id))
  },

  Mutation: {
    addEmployee: (_, { name, position }) => {
      const newEmployee = {
        id: nextId++,
        name,
        position
      };
      employees.push(newEmployee);
      return newEmployee;
    },

    updateEmployee: (_, { id, name, position }) => {
      const employee = employees.find(
        emp => emp.id === Number(id)
      );

      if (!employee) return null;

      employee.name = name;
      employee.position = position;
      return employee;
    },

    deleteEmployee: (_, { id }) => {
      const index = employees.findIndex(
        emp => emp.id === Number(id)
      );

      if (index === -1) return null;

      return employees.splice(index, 1)[0];
    }
  }
};

// 4. Create Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers
});

// 5. Start Server
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 }
});

console.log(`Server ready at ${url}`);0.
123.