"use client";

import { useState } from "react";
import { ColorModeProvider } from "@root/contexts/color-mode-context";

import { CustomTypography } from "@components/custom-typography";
import {
  Button,
  IconButton,
  FilterButton,
  CustomLoadingButton,
  ActionsLoadingButtons,
  ButtonGroups,
  PaginatedButton,
} from "@components/buttons";
import { ChipStatus } from "@components/chips";
import { CustomLabel } from "@components/custom-label";
import { CommonDivider } from "@components/common-divider";
import { CustomPaper } from "@components/custom-paper";
import { ChildrenCard } from "@components/children-card";
import { EmptyStateCard } from "@components/empty-state-card";
import { RecordCountChip } from "@components/record-count-chip";
import { CustomTooltip } from "@components/custom-tooltip";
import { DropdownButton } from "@components/dropdown-button";
import { CommonSearch } from "@components/common-search";
import { CommonFilterButton } from "@components/common-filter-button";
import { CustomModal } from "@components/custom-modal";
import { Alerts } from "@components/alerts";
import { CustomDrawer } from "@components/custom-drawer";
import { CustomAccordion } from "@components/custom-accordion";
import { CustomPagination } from "@components/custom-pagination";
import HorizontalTabs from "@components/tabs/horizontal-tabs";
import { CommonLinearProgress } from "@components/progress-bars/common-linear-progress/CommonLinearProgress";
import { CommonCircularProgress } from "@components/progress-bars/common-circular-progress/CommonCircularProgress";
import { CustomSkeleton } from "@components/skeletons/custom-skeleton";
import { Loader } from "@components/loader";
import { CustomSlider } from "@components/custom-slider";
import { TruncateText } from "@components/truncate-text";
import { ThemeModeToggle } from "@components/theme-mode-toggle";
import { DeleteIcon } from "@components/icons";
import { useForm } from "react-hook-form";
import {
  FormProvider,
  RHFTextField,
  RhfSelect,
  RhfCheckbox,
  CustomSwitch,
  RhfDatePicker,
  SearchableSelect,
} from "@components/rhf";
import { CustomTable } from "@components/custom-table";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-b border-divider py-8">
      <CustomTypography variant="xsBold" component="h2" className="text-foreground">
        {title}
      </CustomTypography>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </section>
  );
}

function KitContent() {
  const [modalOpen, setModalOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [media, setMedia] = useState("Txt");
  const [slider, setSlider] = useState(40);
  const [search, setSearch] = useState("");

  return (
    <main className="mx-auto max-w-[1100px] px-6 py-10">
      <header className="mb-6 flex items-center justify-between">
        <CustomTypography variant="smBold" component="h1" className="text-foreground">
          Tailwind UI Kit
        </CustomTypography>
        <ThemeModeToggle />
      </header>

      <Section title="Typography">
        <div className="flex flex-col gap-1">
          <CustomTypography variant="mdBold" component="p">Heading md/Bold</CustomTypography>
          <CustomTypography variant="xl" component="p">Large label xl</CustomTypography>
          <CustomTypography variant="textMd" component="p" className="text-muted">Body textMd — muted</CustomTypography>
          <CustomTypography variant="textXsMedium" component="p" className="text-label">Caption textXsMedium</CustomTypography>
          <CustomTypography variant="titleSerif" component="p">Serif title</CustomTypography>
        </div>
      </Section>

      <Section title="Buttons">
        <Button variant="contained" color="primary">Primary</Button>
        <Button variant="contained" color="secondary">Secondary</Button>
        <Button variant="contained" color="success">Success</Button>
        <Button variant="contained" color="error">Error</Button>
        <Button variant="outlined" color="primary">Outlined</Button>
        <Button variant="text" color="primary">Text</Button>
        <Button variant="contained" size="small">Small</Button>
        <Button variant="contained" size="large">Large</Button>
        <Button variant="contained" loading>Loading</Button>
        <Button variant="contained" disabled>Disabled</Button>
        <IconButton icon={<DeleteIcon className="h-5 w-5 text-oxblood-500" />} aria-label="delete" />
        <FilterButton />
        <CustomLoadingButton primary={false}>Loading Btn</CustomLoadingButton>
      </Section>

      <Section title="Button group + action buttons">
        <ButtonGroups selected={media} setSelected={setMedia} />
        <div className="w-full">
          <ActionsLoadingButtons submitButtonText="Save" cancelButtonText="Cancel" hasBorder />
        </div>
        <PaginatedButton page={1} totalPages={5} setPage={() => {}} />
      </Section>

      <Section title="Chips">
        <ChipStatus label="Default" type="default" />
        <ChipStatus label="Success" type="success" />
        <ChipStatus label="Warning" type="warning" />
        <ChipStatus label="Error" type="error" />
        <ChipStatus label="Info" type="info" />
        <ChipStatus label="Rounded" type="success" shape="rounded" />
        <ChipStatus label="Outlined" type="info" variant="outlined" />
      </Section>

      <Section title="Labels & dividers">
        <CustomLabel label="Field label" required />
        <CustomLabel label="Errored label" error />
        <div className="w-full">
          <CommonDivider />
        </div>
        <div className="w-full">
          <CommonDivider>OR</CommonDivider>
        </div>
        <div className="flex h-10 items-center gap-3">
          left
          <CommonDivider orientation="vertical" />
          right
        </div>
      </Section>

      <Section title="Cards & counts">
        <CustomPaper className="p-6">
          <CustomTypography variant="textMd">Paper surface</CustomTypography>
        </CustomPaper>
        <div className="w-full max-w-md">
          <ChildrenCard title="Children Card" subtitle="A titled content card" actionBtn actionBtnTitle="Action">
            <CustomTypography variant="textSm" className="text-muted">Card body content.</CustomTypography>
          </ChildrenCard>
        </div>
        <div className="w-full max-w-md">
          <EmptyStateCard title="Nothing here yet" subtitle="Create your first item to get started" buttonText="Create" />
        </div>
        <RecordCountChip totalCount={42} recordName="Users" />
      </Section>

      <Section title="Overlays & menus">
        <CustomTooltip title="Helpful hint" placement="top">
          <Button variant="outlined">Hover me</Button>
        </CustomTooltip>
        <DropdownButton
          dropdownName="Actions"
          dropdownOptions={[
            { id: "1", title: "Edit" },
            { id: "2", title: "Duplicate" },
            { id: "3", title: "Delete" },
          ]}
        />
        <Button variant="contained" onClick={() => setModalOpen(true)}>Open modal</Button>
        <Button variant="outlined" color="error" onClick={() => setAlertOpen(true)}>Open alert</Button>
        <Button variant="outlined" onClick={() => setDrawerOpen(true)}>Open drawer</Button>
      </Section>

      <Section title="Search & filter">
        <div className="w-full max-w-sm">
          <CommonSearch value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search…" />
        </div>
        <CommonFilterButton />
      </Section>

      <Section title="Accordion & tabs">
        <div className="w-full">
          <CustomAccordion title="Accordion title" subTitle="Click to expand">
            <CustomTypography variant="textSm" className="text-muted">Accordion panel content.</CustomTypography>
          </CustomAccordion>
        </div>
        <div className="w-full">
          <HorizontalTabs tabsArray={["Overview", "Details", "Activity"]}>
            <CustomTypography variant="textSm">Overview panel</CustomTypography>
            <CustomTypography variant="textSm">Details panel</CustomTypography>
            <CustomTypography variant="textSm">Activity panel</CustomTypography>
          </HorizontalTabs>
        </div>
      </Section>

      <Section title="Pagination">
        <CustomPagination currentPage={page} totalPages={8} onPageChange={setPage} />
      </Section>

      <Section title="Progress, skeleton, loader, slider">
        <div className="w-full max-w-sm"><CommonLinearProgress value={65} /></div>
        <CommonCircularProgress value={65} />
        <div className="flex w-full max-w-sm flex-col gap-2">
          <CustomSkeleton width="100%" height={16} />
          <CustomSkeleton width="80%" height={16} />
          <CustomSkeleton variant="circular" width={40} height={40} />
        </div>
        <Loader />
        <div className="w-full max-w-sm">
          <CustomSlider value={slider} onChange={(_e, v) => setSlider(v)} min={0} max={100} />
        </div>
        <TruncateText text="This is a very long piece of text that should be truncated nicely" size={24} />
      </Section>

      <Section title="Form fields (react-hook-form)">
        <div className="w-full max-w-lg">
          <FormDemo />
        </div>
      </Section>

      <Section title="Data table (TanStack)">
        <div className="w-full">
          <CustomTable
            isSuccess
            isPagination={false}
            columns={[
              { id: "name", header: "Name", isSortable: true, accessorFn: (r: any) => r.name, cell: (info: any) => info.getValue() },
              { id: "role", header: "Role", accessorFn: (r: any) => r.role, cell: (info: any) => info.getValue() },
              { id: "status", header: "Status", accessorFn: (r: any) => r.status, cell: (info: any) => <ChipStatus label={info.getValue()} type="success" /> },
            ]}
            data={[
              { name: "Ada Lovelace", role: "Engineer", status: "Active" },
              { name: "Alan Turing", role: "Researcher", status: "Active" },
              { name: "Grace Hopper", role: "Admiral", status: "Active" },
            ]}
          />
        </div>
      </Section>

      <CustomModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Example modal"
        message="This modal is powered by Radix Dialog and styled with Tailwind."
        acceptText="Confirm"
        onAccept={() => setModalOpen(false)}
      />

      <Alerts
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
        type="delete"
        title="Delete item?"
        message="This action cannot be undone."
        acceptText="Yes, delete"
        onAccept={() => setAlertOpen(false)}
        onReject={() => setAlertOpen(false)}
      />

      <CustomDrawer isDrawerOpen={drawerOpen} onClose={() => setDrawerOpen(false)} title="Drawer">
        <CustomTypography variant="textSm" className="text-muted">Drawer content goes here.</CustomTypography>
      </CustomDrawer>
    </main>
  );
}

function FormDemo() {
  const methods = useForm({
    defaultValues: { fullName: "", role: "", framework: "", date: "", subscribe: false, active: true },
  });
  return (
    <FormProvider
      methods={methods}
      onSubmit={methods.handleSubmit(() => {})}
      className="flex flex-col gap-4"
    >
      <RHFTextField name="fullName" label="Full name" placeholder="Jane Doe" />
      <RhfSelect
        name="role"
        outerLabel="Role"
        options={[
          { label: "Engineer", value: "engineer" },
          { label: "Designer", value: "designer" },
        ]}
      />
      <SearchableSelect
        name="framework"
        label="Framework"
        options={[
          { label: "Next.js", value: "next" },
          { label: "Remix", value: "remix" },
          { label: "Astro", value: "astro" },
        ]}
      />
      <RhfDatePicker name="date" label="Start date" />
      <div className="flex items-center gap-6">
        <RhfCheckbox name="subscribe" label="Subscribe" />
        <CustomSwitch name="active" label="Active" />
      </div>
      <Button type="submit" variant="contained">Submit</Button>
    </FormProvider>
  );
}

export default function KitPage() {
  return (
    <ColorModeProvider>
      <KitContent />
    </ColorModeProvider>
  );
}
