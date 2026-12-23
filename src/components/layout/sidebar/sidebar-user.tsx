// "use client";

// import {
//   BadgeCheck,
//   Bell,
//   ChevronRightIcon,
//   CreditCard,
//   LogOutIcon,
// } from "lucide-react";

// import { useAuth } from "@/components/auth-provider";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import {
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   useSidebar,
// } from "@/components/ui/sidebar";
// import { getInitials } from "@/lib/helpers/get-initials";
// import Image from "next/image";

// export const GoogleIcon = () => (
//   <Image src={"/logo-google.png"} width={20} height={20} alt={"Google"} />
// );

// export function SidebarUser() {
//   const { isMobile } = useSidebar();
//   const { user, signInWithGoogle, signOut } = useAuth();

//   if (!user) {
//     return (
//       <SidebarMenu>
//         <SidebarMenuItem>
//           <SidebarMenuButton onClick={signInWithGoogle}>
//             <GoogleIcon />
//             <span>Sign in with Google</span>
//           </SidebarMenuButton>
//         </SidebarMenuItem>
//       </SidebarMenu>
//     );
//   }

//   const initials = getInitials(user.user_metadata.name, user.email);
//   const label = user.user_metadata.name || user.email || "User account";

//   return (
//     <SidebarMenu>
//       <SidebarMenuItem>
//         <DropdownMenu>
//           <DropdownMenuTrigger
//             render={
//               <SidebarMenuButton
//                 size="lg"
//                 className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
//               />
//             }
//           >
//             <Avatar className="h-8 w-8">
//               {user.user_metadata.picture ? (
//                 <AvatarImage src={user.user_metadata.picture} alt={label} />
//               ) : null}
//               <AvatarFallback>{initials}</AvatarFallback>
//             </Avatar>
//             <div className="grid flex-1 text-left text-sm leading-tight">
//               <span className="truncate font-medium">
//                 {user.user_metadata.full_name}
//               </span>
//               <span className="truncate text-xs">{user.email}</span>
//             </div>
//             <ChevronRightIcon className="ml-auto size-4" />
//           </DropdownMenuTrigger>
//           <DropdownMenuContent
//             className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
//             side={isMobile ? "bottom" : "right"}
//             align="end"
//             sideOffset={4}
//           >
//             <DropdownMenuGroup>
//               <DropdownMenuItem>
//                 <BadgeCheck />
//                 Account
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 <CreditCard />
//                 Billing
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 <Bell />
//                 Notifications
//               </DropdownMenuItem>
//             </DropdownMenuGroup>
//             <DropdownMenuSeparator />
//             <DropdownMenuItem onClick={signOut}>
//               <LogOutIcon />
//               Sign out
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </SidebarMenuItem>
//     </SidebarMenu>
//   );
// }
