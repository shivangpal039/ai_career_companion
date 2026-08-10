import React from 'react'
import { Icon } from '../../../logo/Icon'
import { Sitem } from './Sitem'
import {
    LayoutDashboard,
    FileText,
    LayoutTemplate,
    ScanSearch,
    BarChart3,
    Code2,
    Bot,
    Mic,
    Map,
    Briefcase,
    ClipboardList,
    Brain,
    FolderKanban,
    Award
} from "lucide-react";

export const Slidebar = () => {

    const items = [
    {
        name: "Dashboard",
        link: "/home/dashboard",
        icon: LayoutDashboard
    },
    {
        name: "Resume Builder",
        link: "/home/resume-builder",
        icon: FileText
    },
    {
        name: "Templates",
        link: "/home/templates",
        icon: LayoutTemplate
    },
    {
        name: "ATS Analyser",
        link: "/home/ats-analyser",
        icon: ScanSearch
    },
    {
        name: "Analytics",
        link: "/home/analytics",
        icon: BarChart3
    },
    {
        name: "Coding Analytics",
        link: "/home/coding-analytics",
        icon: Code2
    },
    {
        name: "AI Mentor",
        link: "/home/ai-mentor",
        icon: Bot
    },
    {
        name: "Mock Interview",
        link: "/home/mock-interview",
        icon: Mic
    },
    {
        name: "Career Roadmap",
        link: "/home/career-roadmap",
        icon: Map
    },
    {
        name: "Jobs",
        link: "/home/jobs",
        icon: Briefcase
    },
    {
        name: "Internship Tracker",
        link: "/home/internship-tracker",
        icon: ClipboardList
    },
    {
        name: "Skill Gap",
        link: "/home/skill-gap",
        icon: Brain
    },
    {
        name: "Portfolio",
        link: "/home/portfolio",
        icon: FolderKanban
    },
    {
        name: "Certificate",
        link: "/home/certificate",
        icon: Award
    }
];

    return (
        <aside className="w-70 h-screen shrink-0 bg-[#0b0f1c] text-white border-gray-800 border-r-2">

            {/* Logo */}
            <div className="h-20 flex items-center px-4">
                <Icon />
            </div>

            {/* Scrollable items */}
            <div className="h-[calc(100%-80px)] overflow-y-auto">
                {items.map((item) => (
                    <Sitem
                        key={item.link}
                        name={item.name}
                        link={item.link}
                        icon={item.icon}
                    />
                ))}
            </div>

        </aside>
    )
}