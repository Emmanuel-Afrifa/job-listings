import Image from "next/image"

const CompanyLogo = ({ imgSrc }: { imgSrc: string}) => {
  return (
    <div className="relative -mt-6 mb-3 lg:mb-0 lg:mt-0 w-12 h-12 lg:w-20 lg:h-20 mr-4">
        <Image
            src = {imgSrc}
            alt = "Company Logo"
            fill
            sizes="(max-width: 768px) 40px, 60px"
            className="object-contain"
        />
    </div>
  )
}

export default CompanyLogo