export enum ProductType {
    Cybersecurity = 'Cybersecurity',
    AI = 'AI',
    Virtualization = 'Virtualization',
    Environmental = 'Environmental',
    IT = 'IT',
    Cloud = 'Cloud',
    Communication = 'Communication',
    Aviation = 'Aviation',
    Encryption = 'Encryption',
    Ecommerce = 'Ecommerce',
    Backoffice = 'Backoffice',
}

export enum Status {
    Passed = 'passed',
    Failed = 'failed',
    Mismatch = 'mismatch',
    Pending = 'pending',
}

export enum Stage {
    Recruiter = 'Recruiter',
    TeamMember = 'Team Member',
    Technical = 'Technical',
    HR = 'HR',
    DepartmentLeader = 'Department Leader',
    Assignment = 'Assignment',
    Tests = 'Tests'
}

export interface Interview {
    id: string
    companyId: number
    companyType: string
    productType: Array<ProductType>
    position: string
    /** ISO date (YYYY-MM-DD), normalized from the source data */
    date: string
    stage: Stage
    method: string
    notes: string
    status: Status,
    summary: string
    duration: number
    interviewer: string
    location: string
    time: string
}

export interface Project {
    id: string
    title: string
    description: string
    technologies: string[]
    imageUrl: string
    githubUrl: string
    liveUrl?: string
}

export interface BlogPost {
    id: string
    title: string
    content: string
    date: string
    tags: string[]
    imageSrc?: string
    imageAlt?: string
    imageDesc?: string
}

export interface GeneralStats {
    totalApplications: number
    rejections: number
    offers: number
    averageResponseTimeInDays: number
}

export interface AboutInfo {
    name: string
    caption: string
    body: string
}

export interface SiteData {
    interviews: Interview[]
    blogPosts: BlogPost[]
    projects: Project[]
    general: GeneralStats
    about: AboutInfo
}
