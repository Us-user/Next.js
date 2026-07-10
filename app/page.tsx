import DeleteButton from './components/DeleteButton'
import AddButton from './components/AddButton'

const api = 'https://to-dos-api.softclub.tj/api/to-dos'

const Home = async () => {
  const res = await fetch(api, {
    cache: 'no-store'
  })
  const json = await res.json()
  const data = json.data || []

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 flex-1 w-full">
      {/* Header section with layout controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-6 border-b border-neutral-800">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
            User Directory
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-neutral-800 border border-neutral-700 text-neutral-400">
              {data.length}
            </span>
          </h1>
          <p className="text-sm text-neutral-400 mt-1">Manage, add, or delete directory members.</p>
        </div>
        <div>
          <AddButton />
        </div>
      </div>

      {/* Grid of Users */}
      {data.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.map((el: any) => {
            const hasImage = el.images && el.images.length > 0 && el.images[0].imageName;
            const imageUrl = hasImage 
              ? `https://to-dos-api.softclub.tj/images/${el.images[0].imageName}`
              : null;

            return (
              <div 
                key={el.id} 
                className="group relative overflow-hidden rounded-2xl border border-neutral-850 bg-neutral-900/40 p-5 text-center shadow-md hover:shadow-xl hover:border-neutral-700/80 transition-all duration-300 flex flex-col items-center justify-between"
              >
                {/* Visual accent top line on hover */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-violet-600 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                
                {/* Avatar container */}
                <div className="relative mt-2 mb-4 w-24 h-24 rounded-full overflow-hidden border-2 border-neutral-850 group-hover:border-violet-500/80 transition-all duration-300 shadow-lg bg-neutral-950 flex items-center justify-center">
                  {imageUrl ? (
                    <img 
                      src={imageUrl} 
                      alt={el.name || "User"} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-violet-600/20 to-indigo-600/20 flex items-center justify-center text-indigo-400 font-bold text-xl uppercase">
                      {el.name ? el.name.charAt(0) : "?"}
                    </div>
                  )}
                </div>

                {/* Text information */}
                <div className="w-full">
                  <h2 className="text-base font-semibold text-white group-hover:text-indigo-400 transition-colors truncate max-w-full">
                    {el.name || "Unnamed User"}
                  </h2>
                  <p className="text-xs text-neutral-400 mt-1 mb-4 line-clamp-2 min-h-[2rem] leading-relaxed break-words">
                    {el.description || "No description provided."}
                  </p>
                </div>

                {/* Actions container */}
                <div className="w-full pt-4 border-t border-neutral-850 flex justify-center">
                  <DeleteButton id={el.id} />
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        /* Empty state styling */
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center rounded-3xl border border-dashed border-neutral-800 bg-neutral-900/10">
          <div className="p-4 rounded-full bg-neutral-900 border border-neutral-800 mb-4 text-neutral-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">No members found</h3>
          <p className="text-sm text-neutral-500 max-w-sm mb-6">The user directory is currently empty. Click the button below to add your first member.</p>
          <AddButton />
        </div>
      )}
    </div>
  )
}

export default Home