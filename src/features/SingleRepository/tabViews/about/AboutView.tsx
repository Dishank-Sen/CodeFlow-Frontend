type prop = {
    userName: string,
    repoName: string,
}

export default function AboutView(prop: prop){
    return(
        // About View
        <div className="flex-1 flex items-center justify-center p-6">
        <div className="bg-[#161b22] rounded-lg border border-[#30363d] p-8 max-w-2xl w-full">
            <h2 className="text-2xl font-semibold mb-4">About</h2>
            <div className="space-y-4 text-gray-300">
            <p>
                <span className="font-semibold">Repository:</span> {prop.repoName}
            </p>
            <p>
                <span className="font-semibold">Owner:</span> {prop.userName}
            </p>
            <p>
                <span className="font-semibold">Description:</span> A repository showcasing code evolution with timeline visualization.
            </p>
            </div>
        </div>
        </div>
    )
}