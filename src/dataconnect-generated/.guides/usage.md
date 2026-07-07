# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createResearcher, createProject, createExperiment, listProjectsWithResearchers } from '@dataconnect/generated';


// Operation CreateResearcher:  For variables, look at type CreateResearcherVars in ../index.d.ts
const { data } = await CreateResearcher(dataConnect, createResearcherVars);

// Operation CreateProject:  For variables, look at type CreateProjectVars in ../index.d.ts
const { data } = await CreateProject(dataConnect, createProjectVars);

// Operation CreateExperiment:  For variables, look at type CreateExperimentVars in ../index.d.ts
const { data } = await CreateExperiment(dataConnect, createExperimentVars);

// Operation ListProjectsWithResearchers: 
const { data } = await ListProjectsWithResearchers(dataConnect);


```