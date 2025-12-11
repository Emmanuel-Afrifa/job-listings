import removeIcon from "../../../public/images/icon-remove.svg"
import Image from "next/image"
import React from "react"

const SelectedSkills = ({ option, setSkills }: { 
    option: string, setSkills: React.Dispatch<React.SetStateAction<string[]>>
}) => {

    const handleRemove = () => {
        setSkills(prevState => prevState.filter(skill => {
            return skill !== option
        }))
    }

    return (
        <div className="bg-background-green flex justify-between mx-1 lg:pl-2 pl-1  items-center font-bold text-green text-xs">
            {option}
            <Image
                src={removeIcon}
                alt="Remove Icon"
                width={22}
                height={22}
                className="object-contain ml-2 bg-green hover:bg-dark-green p-1 hover:cursor-pointer"
                onClick={handleRemove}
            />
        </div>
    )
}

export default SelectedSkills