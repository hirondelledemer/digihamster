import { act, render, screen, waitFor } from "@/config/utils/test-utils";
import EditEventForm, { EventFormProps } from "./EditEventForm";
import mockAxios from "jest-mock-axios";

import { generateEvent } from "@/app/utils/mocks/event";
import { EventsContextProvider } from "@/app/utils/hooks/use-events/provider";
import { ProjectsContextProvider } from "@/app/utils/hooks/use-projects/provider";
import { TasksContextProvider } from "@/app/utils/hooks/use-tasks/provider";
import { PROJECTS_PATH } from "@/app/utils/hooks/use-projects/api";
import { generateListOfProjects } from "@/app/utils/mocks/project";
import { TASKS_PATH } from "@/app/utils/hooks/use-tasks/api";
import { EVENTS_PATH, getEventsPath } from "@/app/utils/hooks/use-events/api";
import { userEvent } from "@storybook/test";
import { generateCustomTasksList } from "@/app/utils/mocks/task";
import { rteTestId } from "../CreateTaskForm/CreateTaskForm";
import { getRichTextEditorTestkit } from "../RichTextEditor/RichTextEditor.testkit";
import { TaskStatus } from "@/app/utils/types/task";

jest.mock("next/navigation", () => ({
  ...jest.requireActual("next/navigation"),
  useSearchParams: () => ({
    get: jest.fn(),
  }),
  useRouter: () => ({
    replace: jest.fn(),
    push: jest.fn(),
  }),
}));

const PROJECTS = generateListOfProjects(3);
const EVENT = generateEvent(1, { project_id: PROJECTS[1].id });
const TASKS = generateCustomTasksList([
  { event_id: EVENT.id },
  { event_id: EVENT.id },
  { event_id: null },
]);

const DEFAULT_PROPS: EventFormProps = {
  onDone: jest.fn(),
  event: EVENT,
};

const assertLoaded = async () => {
  await waitFor(() => expect(mockAxios.queue()).toHaveLength(3));
  await act(async () => {
    mockAxios.mockResponseFor({ url: PROJECTS_PATH }, { data: PROJECTS });
    mockAxios.mockResponseFor({ url: TASKS_PATH }, { data: TASKS });
    mockAxios.mockResponseFor({ url: EVENTS_PATH }, { data: [] });
  });
};

describe("EditEventForm", () => {
  afterEach(() => {
    mockAxios.reset();
  });

  const renderComponent = (props: EventFormProps = DEFAULT_PROPS) =>
    render(
      <ProjectsContextProvider>
        <EventsContextProvider>
          <TasksContextProvider>
            <EditEventForm {...props} />
          </TasksContextProvider>
        </EventsContextProvider>
      </ProjectsContextProvider>,
    );

  it("shows all the inputs", async () => {
    renderComponent();

    await assertLoaded();

    expect(screen.getByRole("textbox", { name: /title/i })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /title/i })).toHaveValue(
      EVENT.title,
    );
    expect(
      screen.getByRole("textbox", { name: /description/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /description/i })).toHaveValue(
      EVENT.description,
    );
    expect(
      screen.getByRole("combobox", { name: /project/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("combobox", { name: /project/i }),
    ).toHaveTextContent(PROJECTS[1].title);
    expect(screen.getByRole("button", { name: /save/i })).toBeInTheDocument();
  });

  it("edits event", async () => {
    renderComponent();

    assertLoaded();

    await userEvent.type(
      screen.getByRole("textbox", { name: /title/i }),
      " edited",
    );

    await userEvent.type(
      screen.getByRole("textbox", { name: /description/i }),
      " edited",
    );

    await userEvent.click(screen.getByRole("combobox", { name: /project/i }));
    await userEvent.click(screen.getAllByRole("option")[2]);

    await userEvent.click(screen.getByRole("button", { name: /save/i }));

    await waitFor(() => {
      expect(mockAxios.patch).toHaveBeenCalledWith(getEventsPath(EVENT.id), {
        description: "event description 1 edited",
        project_id: 2,
        title: "Event 1 edited",
      });
    });
  });

  it("should render the tasks", async () => {
    renderComponent();

    await assertLoaded();

    expect(screen.getByText(TASKS[0].title)).toBeInTheDocument();
    expect(screen.getByText(TASKS[1].title)).toBeInTheDocument();
  });

  it("should create the task for the event", async () => {
    renderComponent();

    await assertLoaded();

    const rte = await screen.findByTestId(rteTestId);
    const rteWrapper = getRichTextEditorTestkit(rte);

    rteWrapper.enterValue("<p>test</p><p>note</p>");
    rteWrapper.blur();

    await userEvent.click(screen.getByRole("button", { name: /create/i }));

    expect(mockAxios.post).toHaveBeenCalledWith(TASKS_PATH, {
      deadline: null,
      description: "note",
      event_id: EVENT.id,
      project_id: NaN, // TODO: fix
      status: TaskStatus.Todo,
      title: "test",
    });
  });
});
