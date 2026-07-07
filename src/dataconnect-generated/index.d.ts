import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateExperimentData {
  experiment_insert: Experiment_Key;
}

export interface CreateExperimentVariables {
  title: string;
  status: string;
  date: DateString;
  projectId: UUIDString;
}

export interface CreateProjectData {
  project_insert: Project_Key;
}

export interface CreateProjectVariables {
  name: string;
  leadResearcherId: UUIDString;
}

export interface CreateResearcherData {
  researcher_insert: Researcher_Key;
}

export interface CreateResearcherVariables {
  name: string;
  email: string;
  role: string;
}

export interface Experiment_Key {
  id: UUIDString;
  __typename?: 'Experiment_Key';
}

export interface ListProjectsWithResearchersData {
  projects: ({
    name: string;
    leadResearcher: {
      name: string;
      role: string;
    };
  })[];
}

export interface Observation_Key {
  id: UUIDString;
  __typename?: 'Observation_Key';
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

export interface Researcher_Key {
  id: UUIDString;
  __typename?: 'Researcher_Key';
}

export interface Sample_Key {
  id: UUIDString;
  __typename?: 'Sample_Key';
}

interface CreateResearcherRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateResearcherVariables): MutationRef<CreateResearcherData, CreateResearcherVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateResearcherVariables): MutationRef<CreateResearcherData, CreateResearcherVariables>;
  operationName: string;
}
export const createResearcherRef: CreateResearcherRef;

export function createResearcher(vars: CreateResearcherVariables): MutationPromise<CreateResearcherData, CreateResearcherVariables>;
export function createResearcher(dc: DataConnect, vars: CreateResearcherVariables): MutationPromise<CreateResearcherData, CreateResearcherVariables>;

interface CreateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  operationName: string;
}
export const createProjectRef: CreateProjectRef;

export function createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;
export function createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateExperimentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateExperimentVariables): MutationRef<CreateExperimentData, CreateExperimentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateExperimentVariables): MutationRef<CreateExperimentData, CreateExperimentVariables>;
  operationName: string;
}
export const createExperimentRef: CreateExperimentRef;

export function createExperiment(vars: CreateExperimentVariables): MutationPromise<CreateExperimentData, CreateExperimentVariables>;
export function createExperiment(dc: DataConnect, vars: CreateExperimentVariables): MutationPromise<CreateExperimentData, CreateExperimentVariables>;

interface ListProjectsWithResearchersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProjectsWithResearchersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListProjectsWithResearchersData, undefined>;
  operationName: string;
}
export const listProjectsWithResearchersRef: ListProjectsWithResearchersRef;

export function listProjectsWithResearchers(options?: ExecuteQueryOptions): QueryPromise<ListProjectsWithResearchersData, undefined>;
export function listProjectsWithResearchers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProjectsWithResearchersData, undefined>;

