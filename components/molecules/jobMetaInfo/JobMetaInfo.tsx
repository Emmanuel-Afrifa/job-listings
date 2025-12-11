import CentreDot from "@/components/atoms/centreDot/CentreDot";

const JobMetaInfo = ({ postedAt, contractType, location }: {
    postedAt: string; contractType: string, location: string
}) => {
    return (
        <div>
            <p className="flex items-center text-xs text-gray-400">
                {postedAt} <CentreDot/> {contractType} <CentreDot/> {location}
            </p>
        </div>
    )
}

export default JobMetaInfo