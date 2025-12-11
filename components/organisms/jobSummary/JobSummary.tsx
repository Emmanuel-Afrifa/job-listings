import CompanyLogo from "@/components/atoms/companyLogo/CompanyLogo"
import JobHeader from "@/components/molecules/jobHeader/JobHeader"
import JobMetaInfo from "@/components/molecules/jobMetaInfo/JobMetaInfo"

type jobDetails = {
    imgSrc: string, 
    jobName: string, 
    newPost: boolean, 
    featured: boolean, 
    jobPosition: string, 
    postedAt: string, 
    contracType: string, 
    location: string
}

const JobSummary = ({ job }: { job: jobDetails}) => {
    return (
        <div className="flex lg:flex-row flex-col  justify-between lg:items-center items-start">
            <CompanyLogo imgSrc={job.imgSrc}/>
            <div>
                <JobHeader jobName={job.jobName} newlyPosted={job.newPost} featured={job.featured} />
                <h3 className="font-bold text-1xl my-2 hover:text-green hover:cursor-pointer">{job.jobPosition}</h3>
                <JobMetaInfo postedAt={job.postedAt} contractType={job.contracType} location={job.location} />
            </div>
        </div>
    )
}

export default JobSummary