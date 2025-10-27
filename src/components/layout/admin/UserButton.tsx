// 'use client';

// import Link from 'next/link';

// // import { signOut } from 'next-auth/react';
// import { Fragment, MouseEvent as ReactMouseEvent } from 'react';

// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTrigger,
// } from '@components/ui/alert-dialog';
// import { Avatar, AvatarFallback } from '@components/ui/avatar';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from '@components/ui/dropdown-menu';
// import FormButton from '@components/ui/formButton';
// import { useAuth } from '@hooks/useAuth';
// import { useAppDispatch } from '@hooks/useStore';
// import { DropdownIcon, UserIcon } from '@icons/index';
// import { handleErrorResponse } from '@lib/utils';
// import { logout } from '@store/reducers/authSlice';
// import api from '@store/services/api';
// import { useLazyLogoutQuery } from '@store/services/auth';
// import { LogOut } from 'lucide-react';
// import { usePathname } from 'next/navigation';
// import { toast } from 'sonner';

// const UserButton = () => {
//   const { user } = useAuth();
//   const pathname = usePathname();
//   const dispatch = useAppDispatch();
//   const pattern = /^(\/dashboard\/?).*/;
//   const [logoutMutation, { isLoading }] = useLazyLogoutQuery();
//   const handleConfirm = async (
//     e: ReactMouseEvent<HTMLButtonElement, MouseEvent>
//   ) => {
//     e.stopPropagation();
//     try {
//       const res = await logoutMutation().unwrap();
//       toast.success('Success', {
//         description: res.message,
//       });
//       dispatch(logout());
//       dispatch(api.util.resetApiState());
//     } catch (error) {
//       handleErrorResponse(error);
//     }
//   };
//   return (
//     <AlertDialog>
//       <DropdownMenu>
//         <DropdownMenuTrigger asChild>
//           <div className="flex shrink-0 cursor-pointer items-center justify-center gap-3">
//             <Avatar>
//               <AvatarFallback className="border bg-white">
//                 <UserIcon />
//               </AvatarFallback>
//             </Avatar>
//             <p className="m-0 p-0 text-base capitalize max-lg:hidden">
//               {user?.first_name}&nbsp;
//               {user?.last_name}
//             </p>
//             <DropdownIcon />
//           </div>
//         </DropdownMenuTrigger>
//         <DropdownMenuContent className="w-56" align="end" forceMount>
//           <DropdownMenuLabel className="font-normal">
//             <div className="flex flex-col gap-2 space-y-1">
//               <p className="m-0 text-lg font-medium leading-none">
//                 {user?.first_name}&nbsp;
//                 {user?.last_name}
//               </p>
//               <p className="m-0 w-[195px] overflow-hidden text-ellipsis text-xs leading-none text-muted-foreground">
//                 {user?.email}
//               </p>
//             </div>
//           </DropdownMenuLabel>
//           {!pattern.test(pathname) && (
//             <Fragment>
//               <DropdownMenuSeparator />
//               <DropdownMenuGroup>
//                 <Link href="/dashboard">
//                   <DropdownMenuItem>Dashboard</DropdownMenuItem>
//                 </Link>
//               </DropdownMenuGroup>
//             </Fragment>
//           )}
//           <DropdownMenuSeparator />
//           <AlertDialogTrigger className="w-full">
//             <DropdownMenuItem>Log Out</DropdownMenuItem>
//           </AlertDialogTrigger>
//         </DropdownMenuContent>
//       </DropdownMenu>
//       <AlertDialogContent className="w-full max-w-[400px]">
//         <AlertDialogHeader>
//           <div className="flex flex-col items-start">
//             <div className="flex items-center justify-center gap-2">
//               <div className="mx-auto flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0">
//                 <LogOut className="text-destructive" size={14} />
//               </div>
//               <h3 className="font-jakarta text-xl font-medium leading-6 text-title dark:text-gray-100">
//                 Confirm log out
//               </h3>
//             </div>
//             <p className="mt-2 text-[13px] text-gray-500">
//               Are you sure you want to log out? You will be signed out of your
//               account, and any unsaved changes may be lost.
//             </p>
//           </div>
//         </AlertDialogHeader>
//         <AlertDialogFooter className="mt-4">
//           <AlertDialogCancel>Cancel</AlertDialogCancel>
//           <AlertDialogAction asChild>
//             <FormButton
//               text="Logout"
//               loadingText="Logging out"
//               loading={isLoading}
//               className="!mt-0"
//               onClick={handleConfirm}
//             />
//           </AlertDialogAction>
//         </AlertDialogFooter>
//       </AlertDialogContent>
//     </AlertDialog>
//   );
// };

// export default UserButton;
