"use client"
import jobData from "../public/data.json"
import JobSummary from "@/components/organisms/jobSummary/JobSummary";
import Requirements from "@/components/molecules/requirements/Requirements";
import SelectedSkills from "@/components/atoms/selectedSkills/SelectedSkills";
import { useState } from "react";

export default function Home() {
    const [filteredSkills, setFilteredSkills] = useState<string[]>([])
    
    type jobType = {
        id: number, company: string, logo: string,
        new: boolean, featured: boolean, position: string,
        role: string, level: string, postedAt: string,
        contract: string, location: string, languages: string[], tools: string[]

    }

    const getAllSkills = (job: jobType) => {
        return [job.role, job.level, ...job.languages, ...job.tools]
    }

    const filteredData = jobData.filter(job => {
        if (filteredSkills.length === 0) return true;
        const jobSkills = getAllSkills(job)
        return filteredSkills.every(skill => jobSkills.includes(skill))
    })

    const handleClearFilters = () => {
        setFilteredSkills([])
    }

    console.log("1111", filteredSkills, setFilteredSkills)
    return (
        <main className="bg-background-green" >
            <div className="bg-[url('../public/images/bg-header-mobile.svg')] bg-no-repeat bg-green
                md:bg-[url('../public/images/bg-header-desktop.svg')] w-full h-32 bg-cover relative">
            </div>
            <div className="absolute top-12 left-1/2 -translate-x-1/2 mx-auto w-11/12 px-4 lg:max-w-7xl py-8 my-0">
                { filteredSkills.length > 0 &&
                    <div className="w-full flex lg:max-w-full max-w-sm mx-auto bg-white justify-between shadow-lg rounded-md py-4 mt-6 px-4 lg:px-8">
                        <div className="flex gap-1 lg w-3/4 lg:w-1/2 flex-wrap lg:flex-nowrap">
                          {
                              filteredSkills.length > 0 && filteredSkills.map((chosenSkill, index) => {
                                  return <SelectedSkills option={chosenSkill} key={index} setSkills={setFilteredSkills} />
                              })
                          }
                        </div>
                        <p onClick={handleClearFilters} className="font-bold hover:cursor-pointer hover:text-green hover:underline">Clear</p>
                    </div>
                }
            </div>
            <div className="mx-auto w-11/12 max-w-7xl px-4 py-8 mt-10 lg:mt-0">
                <div className="w-full">
                    {
                        filteredData.map(data => {
                            const skillsRequired = [
                                data.role, data.level, ...(data.languages || []), ...(data.tools || [])
                            ]

                            const jobDetails = {
                                imgSrc: data.logo,
                                jobName: data.company, 
                                newPost: data.new, 
                                featured: data.featured, 
                                jobPosition: data.position, 
                                postedAt: data.postedAt, 
                                contracType: data.contract, 
                                location: data.location
                            }

                            return (
                                <div key={data.id} className={`w-full lg:max-w-full max-w-sm mx-auto flex flex-col lg:flex-row bg-white justify-between shadow-lg rounded-md h-auto lg:h-36 my-10 lg:my-6 pb-6 lg:pb-0 lg:px-8 px-6 ${jobDetails.featured ? "border-l-4 border-green" : "border-l-0"}`}>
                                    <JobSummary job={jobDetails} />
                                    <div className="w-full h-0.5 bg-gray-400 mx-auto lg:hidden my-5"></div>
                                    <Requirements skills={filteredSkills} setSkills={setFilteredSkills} skillsRequired={skillsRequired} />
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </main>
    )
}
