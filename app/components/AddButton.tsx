'use client'
import React, { useState } from 'react'
import { addUser } from '../action'

const AddButton = () => {
    const [open, setOpen] = useState(false)
    const [fileName, setFileName] = useState('')

    const user=async(e)=>{
        e.preventDefault()
        let newUser=new FormData(e.currentTarget)
        // newUser.append('Name', e.target.name.value)
        // newUser.append('Description', e.target.description.value)
        // for(let i=0;i<e.target.images.files.length;i++){
        //     newUser.append('Images', e.target.images.files[i])
        // }
        await addUser(newUser)
        setOpen(false)
    }
    return (
        <>
            <button 
                onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 active:scale-95 transition-all duration-200 cursor-pointer"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Add User
            </button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
                    {/* Backdrop with blur */}
                    <div 
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
                        onClick={() => {
                            setFileName('');
                            setOpen(false);
                        }}
                    />
                    
                    {/* Modal container card */}
                    <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl border border-neutral-850 bg-neutral-900 p-6 text-left align-middle shadow-2xl transition-all duration-300 scale-100 opacity-100">
                        {/* Title block */}
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-xl font-bold text-white tracking-tight">Add New User</h2>
                            <button 
                                onClick={() => {
                                    setFileName('');
                                    setOpen(false);
                                }}
                                className="text-neutral-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-neutral-800 cursor-pointer"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={(e) => {
                            user(e);
                            setFileName('');
                        }} className="space-y-4">
                            {/* File Upload UI */}
                            <div>
                                <label className="block text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-2">Avatar Image</label>
                                <div className="flex items-center justify-center w-full">
                                    <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-neutral-800 hover:border-neutral-700 rounded-xl cursor-pointer bg-neutral-950 hover:bg-neutral-900/60 transition-all group">
                                        <div className="flex flex-col items-center justify-center pt-4 pb-4 px-3 text-center">
                                            {fileName ? (
                                                <>
                                                    <svg className="w-8 h-8 mb-2 text-indigo-400 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                    </svg>
                                                    <p className="text-sm text-neutral-200 font-medium truncate max-w-xs">{fileName}</p>
                                                    <p className="text-xs text-neutral-500 mt-1">Click to replace file</p>
                                                </>
                                            ) : (
                                                <>
                                                    <svg className="w-7 h-7 mb-2 text-neutral-400 group-hover:text-neutral-300 transition-colors" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                                                    </svg>
                                                    <p className="text-xs text-neutral-400 group-hover:text-neutral-300 font-medium">
                                                        <span className="font-semibold">Click to upload</span> avatar image
                                                    </p>
                                                    <p className="text-[10px] text-neutral-500 mt-0.5">PNG, JPG, WEBP or GIF</p>
                                                </>
                                            )}
                                        </div>
                                        <input 
                                            type="file" 
                                            name="images" 
                                            className="hidden" 
                                            accept="image/*" 
                                            required
                                            onChange={(e) => {
                                                if (e.target.files && e.target.files.length > 0) {
                                                    setFileName(e.target.files[0].name);
                                                }
                                            }}
                                        />
                                    </label>
                                </div>
                            </div>

                            {/* Name Input */}
                            <div>
                                <label className="block text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Name</label>
                                <input 
                                    type="text" 
                                    name="name" 
                                    placeholder="Enter full name"
                                    required
                                    className="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white text-sm placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-violet-500/80 focus:border-transparent hover:border-neutral-700 transition-all"
                                />
                            </div>

                            {/* Description Input */}
                            <div>
                                <label className="block text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Description</label>
                                <textarea 
                                    name="description" 
                                    placeholder="Provide a brief description..."
                                    required
                                    rows={3}
                                    className="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white text-sm placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-violet-500/80 focus:border-transparent hover:border-neutral-700 transition-all resize-none"
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-3 justify-end pt-3">
                                <button 
                                    type="button" 
                                    onClick={() => {
                                        setFileName('');
                                        setOpen(false);
                                    }}
                                    className="px-4 py-2.5 rounded-xl border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-850 transition-all text-xs font-semibold cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold transition-all shadow-md shadow-violet-500/10 cursor-pointer"
                                >
                                    Create User
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}

export default AddButton