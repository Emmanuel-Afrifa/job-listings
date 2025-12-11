import React from "react"

const SkillOption = ({ name, skills, setSkills }: { 
    name: string, skills: string[], setSkills: React.Dispatch<React.SetStateAction<string[]>>
}) => {

    console.log("333", skills, setSkills)

    const handleAddFilter = () => {
        if (!skills?.includes(name)){
            setSkills(prevFilters => [...prevFilters, name])
        } 
    }

    return (
        <div className="text-green bg-background-green text-xs p-2 
            font-bold hover:bg-green hover:cursor-pointer hover:text-white"
            onClick={handleAddFilter}
        >
            {name}  
        </div>
    )
}

export default SkillOption