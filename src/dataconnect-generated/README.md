# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListProjectsWithResearchers*](#listprojectswithresearchers)
- [**Mutations**](#mutations)
  - [*CreateResearcher*](#createresearcher)
  - [*CreateProject*](#createproject)
  - [*CreateExperiment*](#createexperiment)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListProjectsWithResearchers
You can execute the `ListProjectsWithResearchers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProjectsWithResearchers(options?: ExecuteQueryOptions): QueryPromise<ListProjectsWithResearchersData, undefined>;

interface ListProjectsWithResearchersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProjectsWithResearchersData, undefined>;
}
export const listProjectsWithResearchersRef: ListProjectsWithResearchersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProjectsWithResearchers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProjectsWithResearchersData, undefined>;

interface ListProjectsWithResearchersRef {
  ...
  (dc: DataConnect): QueryRef<ListProjectsWithResearchersData, undefined>;
}
export const listProjectsWithResearchersRef: ListProjectsWithResearchersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProjectsWithResearchersRef:
```typescript
const name = listProjectsWithResearchersRef.operationName;
console.log(name);
```

### Variables
The `ListProjectsWithResearchers` query has no variables.
### Return Type
Recall that executing the `ListProjectsWithResearchers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProjectsWithResearchersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListProjectsWithResearchersData {
  projects: ({
    name: string;
    leadResearcher: {
      name: string;
      role: string;
    };
  })[];
}
```
### Using `ListProjectsWithResearchers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProjectsWithResearchers } from '@dataconnect/generated';


// Call the `listProjectsWithResearchers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProjectsWithResearchers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProjectsWithResearchers(dataConnect);

console.log(data.projects);

// Or, you can use the `Promise` API.
listProjectsWithResearchers().then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

### Using `ListProjectsWithResearchers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProjectsWithResearchersRef } from '@dataconnect/generated';


// Call the `listProjectsWithResearchersRef()` function to get a reference to the query.
const ref = listProjectsWithResearchersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProjectsWithResearchersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateResearcher
You can execute the `CreateResearcher` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createResearcher(vars: CreateResearcherVariables): MutationPromise<CreateResearcherData, CreateResearcherVariables>;

interface CreateResearcherRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateResearcherVariables): MutationRef<CreateResearcherData, CreateResearcherVariables>;
}
export const createResearcherRef: CreateResearcherRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createResearcher(dc: DataConnect, vars: CreateResearcherVariables): MutationPromise<CreateResearcherData, CreateResearcherVariables>;

interface CreateResearcherRef {
  ...
  (dc: DataConnect, vars: CreateResearcherVariables): MutationRef<CreateResearcherData, CreateResearcherVariables>;
}
export const createResearcherRef: CreateResearcherRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createResearcherRef:
```typescript
const name = createResearcherRef.operationName;
console.log(name);
```

### Variables
The `CreateResearcher` mutation requires an argument of type `CreateResearcherVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateResearcherVariables {
  name: string;
  email: string;
  role: string;
}
```
### Return Type
Recall that executing the `CreateResearcher` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateResearcherData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateResearcherData {
  researcher_insert: Researcher_Key;
}
```
### Using `CreateResearcher`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createResearcher, CreateResearcherVariables } from '@dataconnect/generated';

// The `CreateResearcher` mutation requires an argument of type `CreateResearcherVariables`:
const createResearcherVars: CreateResearcherVariables = {
  name: ..., 
  email: ..., 
  role: ..., 
};

// Call the `createResearcher()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createResearcher(createResearcherVars);
// Variables can be defined inline as well.
const { data } = await createResearcher({ name: ..., email: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createResearcher(dataConnect, createResearcherVars);

console.log(data.researcher_insert);

// Or, you can use the `Promise` API.
createResearcher(createResearcherVars).then((response) => {
  const data = response.data;
  console.log(data.researcher_insert);
});
```

### Using `CreateResearcher`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createResearcherRef, CreateResearcherVariables } from '@dataconnect/generated';

// The `CreateResearcher` mutation requires an argument of type `CreateResearcherVariables`:
const createResearcherVars: CreateResearcherVariables = {
  name: ..., 
  email: ..., 
  role: ..., 
};

// Call the `createResearcherRef()` function to get a reference to the mutation.
const ref = createResearcherRef(createResearcherVars);
// Variables can be defined inline as well.
const ref = createResearcherRef({ name: ..., email: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createResearcherRef(dataConnect, createResearcherVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.researcher_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.researcher_insert);
});
```

## CreateProject
You can execute the `CreateProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createProjectRef:
```typescript
const name = createProjectRef.operationName;
console.log(name);
```

### Variables
The `CreateProject` mutation requires an argument of type `CreateProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateProjectVariables {
  name: string;
  leadResearcherId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateProjectData {
  project_insert: Project_Key;
}
```
### Using `CreateProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createProject, CreateProjectVariables } from '@dataconnect/generated';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  name: ..., 
  leadResearcherId: ..., 
};

// Call the `createProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createProject(createProjectVars);
// Variables can be defined inline as well.
const { data } = await createProject({ name: ..., leadResearcherId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createProject(dataConnect, createProjectVars);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
createProject(createProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

### Using `CreateProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createProjectRef, CreateProjectVariables } from '@dataconnect/generated';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  name: ..., 
  leadResearcherId: ..., 
};

// Call the `createProjectRef()` function to get a reference to the mutation.
const ref = createProjectRef(createProjectVars);
// Variables can be defined inline as well.
const ref = createProjectRef({ name: ..., leadResearcherId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createProjectRef(dataConnect, createProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

## CreateExperiment
You can execute the `CreateExperiment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createExperiment(vars: CreateExperimentVariables): MutationPromise<CreateExperimentData, CreateExperimentVariables>;

interface CreateExperimentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateExperimentVariables): MutationRef<CreateExperimentData, CreateExperimentVariables>;
}
export const createExperimentRef: CreateExperimentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createExperiment(dc: DataConnect, vars: CreateExperimentVariables): MutationPromise<CreateExperimentData, CreateExperimentVariables>;

interface CreateExperimentRef {
  ...
  (dc: DataConnect, vars: CreateExperimentVariables): MutationRef<CreateExperimentData, CreateExperimentVariables>;
}
export const createExperimentRef: CreateExperimentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createExperimentRef:
```typescript
const name = createExperimentRef.operationName;
console.log(name);
```

### Variables
The `CreateExperiment` mutation requires an argument of type `CreateExperimentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateExperimentVariables {
  title: string;
  status: string;
  date: DateString;
  projectId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateExperiment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateExperimentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateExperimentData {
  experiment_insert: Experiment_Key;
}
```
### Using `CreateExperiment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createExperiment, CreateExperimentVariables } from '@dataconnect/generated';

// The `CreateExperiment` mutation requires an argument of type `CreateExperimentVariables`:
const createExperimentVars: CreateExperimentVariables = {
  title: ..., 
  status: ..., 
  date: ..., 
  projectId: ..., 
};

// Call the `createExperiment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createExperiment(createExperimentVars);
// Variables can be defined inline as well.
const { data } = await createExperiment({ title: ..., status: ..., date: ..., projectId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createExperiment(dataConnect, createExperimentVars);

console.log(data.experiment_insert);

// Or, you can use the `Promise` API.
createExperiment(createExperimentVars).then((response) => {
  const data = response.data;
  console.log(data.experiment_insert);
});
```

### Using `CreateExperiment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createExperimentRef, CreateExperimentVariables } from '@dataconnect/generated';

// The `CreateExperiment` mutation requires an argument of type `CreateExperimentVariables`:
const createExperimentVars: CreateExperimentVariables = {
  title: ..., 
  status: ..., 
  date: ..., 
  projectId: ..., 
};

// Call the `createExperimentRef()` function to get a reference to the mutation.
const ref = createExperimentRef(createExperimentVars);
// Variables can be defined inline as well.
const ref = createExperimentRef({ title: ..., status: ..., date: ..., projectId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createExperimentRef(dataConnect, createExperimentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.experiment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.experiment_insert);
});
```

