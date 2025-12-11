import SkillOption from "@/components/atoms/techStack/skillOption"
import React from "react"

const Requirements = ({ skillsRequired, skills, setSkills }: { 
    skillsRequired: string[], skills: string[], setSkills: React.Dispatch<React.SetStateAction<string[]>>
}) => {
    console.log("222", skills, setSkills)
    return (
      <div className="flex lg:flex-row lg:flex-nowrap flex-wrap lg:gap-0 gap-2 items-center lg:space-x-2">
          {
              skillsRequired.map((skill, index) => {
                  return <SkillOption skills={skills} setSkills={setSkills} name={skill} key={`skill-${index}`} />
              })
          }
      </div>
    )
}

export default Requirements

