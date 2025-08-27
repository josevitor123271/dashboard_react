// Components
import { Button } from "@/components/ui/button"
import {
    SidebarProvider,
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    // SidebarDivider,
} from "@/components/ui/sidebar"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHome as Home, faInbox as Inbox, faCalendar as Calendar, faSearch as Search, faCog as Settings, faBullhorn as Marketing, faCreditCard as Payments, faServer as System } from '@fortawesome/free-solid-svg-icons'
import HoverCardDemo from "@/components/comp-364"

const categories = [
    {
        name: "MARKETING",
        items: [
            { title: "Campaigns", url: "#", icon: Marketing },
            { title: "Home", url: "#", icon: Home },
        ],
    },
    {
        name: "PAYMENTS",
        items: [
            { title: "Transactions", url: "#", icon: Payments },
            { title: "Inbox", url: "#", icon: Inbox },
        ],
    },
    {
        name: "SYSTEM",
        items: [
            { title: "Calendar", url: "#", icon: Calendar },
            { title: "Search", url: "#", icon: Search },
            { title: "Settings", url: "#", icon: Settings },
            { title: "Server", url: "#", icon: System },
        ],
    },
]

const myApp = () => {

    function renderIcontextitle(item: { icon: any; title: string }) {
        return (
            <div className="flex items-center space-x-2 my-1">
                <FontAwesomeIcon icon={item.icon} className="mx-2" />
                <span>{item.title}</span>
            </div>
        )
    }

    return (
        <div className="flex h-screen">
            <SidebarProvider>
                <Sidebar className="w-74 bg-gray-800 text-white">
                    <SidebarHeader className="p-6">
                        <h1 className="text-2xl font-bold mt-6 mb-4">My Dashboard</h1>
                    </SidebarHeader>
                    <SidebarContent>
                        {categories.map((category) => (
                            <div key={category.name} className="my-0.5">
                                <div className="px-6 py-2.5 text-xs font-semibold text-gray-400 uppercase">
                                    {category.name}
                                </div>
                                {category.items.map((item) => (
                                    <SidebarGroup key={item.title} title={item.title}>
                                        <a
                                            href={item.url}
                                            className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-200 rounded"
                                        >
                                            {renderIcontextitle(item)}
                                        </a>
                                    </SidebarGroup>
                                ))}
                            </div>
                        ))}
                    </SidebarContent>
                    <div className="m-4 p-4 bg-gray-200 rounded-lg">
                        <HoverCardDemo />
                    </div>
                    <SidebarFooter>
                        <Button className="w-full mb-2">Logout Account</Button>
                    </SidebarFooter>
                </Sidebar>
            </SidebarProvider>
        </div>
    )
}

export default myApp;
