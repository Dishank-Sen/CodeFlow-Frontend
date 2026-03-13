import RepoCreateForm from "./repoCreateForm/RepoCreateForm"

export default function NewRepository() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-gray-200 flex flex-col items-center justify-center">
      <main className="flex py-8 px-4 md:px-8 items-center justify-center w-full">
        <RepoCreateForm />
      </main>
    </div>
  )
}
