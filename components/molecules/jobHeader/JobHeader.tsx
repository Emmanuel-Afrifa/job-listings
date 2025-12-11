import Tags from "@/components/atoms/tags/Tags"

const JobHeader = ({ jobName, newlyPosted, featured}: {
    jobName: string, newlyPosted: boolean, featured: boolean
}) => {
    return (
        <div className="flex items-center">
            <p className="text-green text-xs font-bold mr-2">{jobName}</p>
            {
                newlyPosted && <Tags name="NEW!" bgColor="bg-green" />
            }
            {
                featured && <Tags name="FEATURED" bgColor="bg-dark-green" />
            }
        </div>
    )
}

export default JobHeader