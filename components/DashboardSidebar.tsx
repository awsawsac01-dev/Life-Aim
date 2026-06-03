"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  Home,
  User,
  Wallet,
  IndianRupee,
  Users,
  FileText,
  Network,
  Headphones,
  BarChart3,
  TrendingUp,
  ShoppingBag,
  ShoppingCart,
  CircleDollarSign,
  Receipt,
  BadgeCheck,
  History,
  GitBranch,
  Crown,
  Award,
  Gem,
  Workflow,
  ShieldCheck,
  Package2,
  LogOut,
  ChevronDown,
  Clock3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/app/context/AuthContext";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  children?: NavItem[];
}

interface DashboardSidebarProps {
  role: "client" | "owner";
}

export function DashboardSidebar({ role }: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const clientNav: NavItem[] = [
    {
      label: "Dashboard",
      href: "/dashboard/client",
      icon: <Home className="w-5 h-5" />,
    },

    {
      label: "Account Settings",
      href: "/dashboard/client/profile",
      icon: <User className="w-5 h-5" />,
      children: [
        {
          label: "Profile",
          href: "/dashboard/client/profile",
          icon: <User className="w-4 h-4" />,
        },
        {
          label: "KYC Verification",
          href: "/dashboard/client/profile/kyc",
          icon: <ShieldCheck className="w-4 h-4" />,
        },
        {
          label: "Bank Details",
          href: "/dashboard/client/profile/bank",
          icon: <Wallet className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Wallet Hub",
      href: "/dashboard/client/wallet",
      icon: <Wallet className="w-5 h-5" />,
      children: [
        {
          label: "Main Wallet",
          href: "/dashboard/client/wallet",
          icon: <Wallet className="w-4 h-4" />,
        },
        {
          label: "Wallet Statement",
          href: "/dashboard/client/wallet/statement",
          icon: <Receipt className="w-4 h-4" />,
        },
        {
          label: "Fund Request",
          href: "/dashboard/client/wallet/fund-request",
          icon: <IndianRupee className="w-4 h-4" />,
        },
        {
          label: "Fund Status",
          href: "/dashboard/client/wallet/fund-status",
          icon: <BadgeCheck className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Product Master",
      href: "/dashboard/client/products",
      icon: <ShoppingBag className="w-5 h-5" />,
      children: [
        {
          label: "Purchase",
          href: "/dashboard/client/products",
          icon: <Package2 className="w-4 h-4" />,
        },
        {
          label: "My Cart",
          href: "/dashboard/client/products/cart",
          icon: <ShoppingCart className="w-4 h-4" />,
        },
        {
          label: "Invoice List",
          href: "/dashboard/client/products/invoices",
          icon: <Receipt className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Payout Center",
      href: "/dashboard/client/payout",
      icon: <CircleDollarSign className="w-5 h-5" />,
      children: [
        {
          label: "Member Payout",
          href: "/dashboard/client/payout/member",
          icon: <IndianRupee className="w-4 h-4" />,
        },
        {
          label: "Payout History",
          href: "/dashboard/client/payout/history",
          icon: <History className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Earnings Insights",
      href: "/dashboard/client/earnings",
      icon: <TrendingUp className="w-5 h-5" />,
      children: [
        {
          label: "Binary Income",
          href: "/dashboard/client/earnings/binary-income",
          icon: <GitBranch className="w-4 h-4" />,
        },
        {
          label: "Direct Income",
          href: "/dashboard/client/earnings/direct-income",
          icon: <Users className="w-4 h-4" />,
        },
        {
          label: "Royalty Income",
          href: "/dashboard/client/earnings/royalty",
          icon: <Crown className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Reports",
      href: "/dashboard/client/reports",
      icon: <FileText className="w-5 h-5" />,
      children: [
        {
          label: "Rank Report",
          href: "/dashboard/client/reports/rank-report",
          icon: <Award className="w-4 h-4" />,
        },
        {
          label: "Royalty Report",
          href: "/dashboard/client/reports/royalty-report",
          icon: <Gem className="w-4 h-4" />,
        },
        {
          label: "Matching Report",
          href: "/dashboard/client/reports/matching-report",
          icon: <BarChart3 className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Network",
      href: "/dashboard/client/network",
      icon: <Network className="w-5 h-5" />,
      children: [
        {
          label: "Direct Team",
          href: "/dashboard/client/network/direct",
          icon: <Users className="w-4 h-4" />,
        },
        {
          label: "Downline Team",
          href: "/dashboard/client/network/downline",
          icon: <GitBranch className="w-4 h-4" />,
        },
        {
          label: "Genealogy Tree",
          href: "/dashboard/client/network/tree",
          icon: <Workflow className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Support",
      href: "/dashboard/client/support",
      icon: <Headphones className="w-5 h-5" />,
    },
  ];
  const ownerNav: NavItem[] = [
    {
      label: "Dashboard",
      href: "/dashboard/owner",
      icon: <Home className="w-5 h-5" />,
    },
    {
      label: "User Activity",
      href: "/dashboard/owner/history",
      icon: <Clock3 className="w-5 h-5" />,
    },

    {
      label: "Master",
      href: "/dashboard/owner/master",
      icon: <User className="w-5 h-5" />,
      children: [
        {
          label: "Member Profile",
          href: "/dashboard/owner/master/member-profile",
          icon: <User className="w-4 h-4" />,
        },
        {
          label: "Change Image",
          href: "/dashboard/owner/master/change-image",
          icon: <User className="w-4 h-4" />,
        },
        {
          label: "Admin Profile",
          href: "/dashboard/owner/master/admin-profile",
          icon: <ShieldCheck className="w-4 h-4" />,
        },
        {
          label: "All Password",
          href: "/dashboard/owner/master/all-password",
          icon: <ShieldCheck className="w-4 h-4" />,
        },
        {
          label: "Profile Access",
          href: "/dashboard/owner/master/profile-access",
          icon: <Users className="w-4 h-4" />,
        },
        {
          label: "Set News",
          href: "/dashboard/owner/master/set-news",
          icon: <FileText className="w-4 h-4" />,
        },
        {
          label: "Blocked Member",
          href: "/dashboard/owner/master/blocked-member",
          icon: <X className="w-4 h-4" />,
        },
        {
          label: "Un-Blocked Member",
          href: "/dashboard/owner/master/un-blocked-member",
          icon: <BadgeCheck className="w-4 h-4" />,
        },

        {
          label: "Set Company QR",
          href: "/dashboard/owner/master/set-company-qr",
          icon: <Wallet className="w-4 h-4" />,
        },
        {
          label: "Set Royalty",
          href: "/dashboard/owner/master/set-royalty",
          icon: <Crown className="w-4 h-4" />,
        },
        {
          label: "Set Pop Up",
          href: "/dashboard/owner/master/set-pop-up",
          icon: <TrendingUp className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Product Stock",
      href: "/dashboard/owner/product-stock",
      icon: <ShoppingBag className="w-5 h-5" />,
      children: [
        {
          label: "Set Category",
          href: "/dashboard/owner/product-stock/set-category",
          icon: <Package2 className="w-4 h-4" />,
        },
        {
          label: "Add Products",
          href: "/dashboard/owner/product-stock/add-products",
          icon: <ShoppingCart className="w-4 h-4" />,
        },
        {
          label: "Set Shipping Charges",
          href: "/dashboard/owner/product-stock/set-shipping-charges",
          icon: <IndianRupee className="w-4 h-4" />,
        },
        {
          label: "User Pending Invoice",
          href: "/dashboard/owner/product-stock/user-pending-invoice",
          icon: <Receipt className="w-4 h-4" />,
        },
        {
          label: "User Delivered Invoice",
          href: "/dashboard/owner/product-stock/user-delivered-invoice",
          icon: <BadgeCheck className="w-4 h-4" />,
        },
        {
          label: "Remained Stock",
          href: "/dashboard/owner/product-stock/user-delivered-invoice",
          icon: <BadgeCheck className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "For Front",
      href: "/dashboard/owner/for-front",
      icon: <TrendingUp className="w-5 h-5" />,
      children: [
        {
          label: "Front Products",
          href: "/dashboard/owner/for-front/front-products",
          icon: <ShoppingBag className="w-4 h-4" />,
        },
        {
          label: "Set Slider",
          href: "/dashboard/owner/for-front/set-slider",
          icon: <TrendingUp className="w-4 h-4" />,
        },
        {
          label: "Set Acheiver",
          href: "/dashboard/owner/for-front/set-acheiver",
          icon: <Award className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "KYC/BANK",
      href: "/dashboard/owner/kyc-bank",
      icon: <ShieldCheck className="w-5 h-5" />,
      children: [
        {
          label: "Pending",
          href: "/dashboard/owner/kyc-bank/pending",
          icon: <History className="w-4 h-4" />,
        },
        {
          label: "Approved",
          href: "/dashboard/owner/kyc-bank/approved",
          icon: <BadgeCheck className="w-4 h-4" />,
        },
        {
          label: "Reject",
          href: "/dashboard/owner/kyc-bank/reject",
          icon: <X className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Deposit Wallet",
      href: "/dashboard/owner/deposit-wallet",
      icon: <Wallet className="w-5 h-5" />,
      children: [
        {
          label: "Request List",
          href: "/dashboard/owner/deposit-wallet/request-list",
          icon: <History className="w-4 h-4" />,
        },
        {
          label: "Approved List",
          href: "/dashboard/owner/deposit-wallet/approved-list",
          icon: <BadgeCheck className="w-4 h-4" />,
        },
        {
          label: "Reject List",
          href: "/dashboard/owner/deposit-wallet/reject-list",
          icon: <X className="w-4 h-4" />,
        },
        {
          label: "Fund Wallet Master",
          href: "/dashboard/owner/deposit-wallet/fund-wallet-master",
          icon: <IndianRupee className="w-4 h-4" />,
        },
        {
          label: "Fund Wallet History",
          href: "/dashboard/owner/deposit-wallet/fund-wallet-history",
          icon: <Receipt className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Financial",
      href: "/dashboard/owner/financial",
      icon: <IndianRupee className="w-5 h-5" />,
      children: [
        {
          label: "Set Admin Charges",
          href: "/dashboard/owner/financial/set-admin-charges",
          icon: <Wallet className="w-4 h-4" />,
        },
        {
          label: "Bank Verification List",
          href: "/dashboard/owner/financial/bank-verification-list",
          icon: <ShieldCheck className="w-4 h-4" />,
        },
        {
          label: "Pending Payout",
          href: "/dashboard/owner/financial/pending-payout",
          icon: <History className="w-4 h-4" />,
        },
        {
          label: "Paided Payout",
          href: "/dashboard/owner/financial/paided-payout",
          icon: <BadgeCheck className="w-4 h-4" />,
        },
        {
          label: "Income Report",
          href: "/dashboard/owner/financial/income-report",
          icon: <BarChart3 className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Member List",
      href: "/dashboard/owner/member-list",
      icon: <Users className="w-5 h-5" />,
      children: [
        {
          label: "Active Member",
          href: "/dashboard/owner/member-list/active-member",
          icon: <BadgeCheck className="w-4 h-4" />,
        },
        {
          label: "InActive Member",
          href: "/dashboard/owner/member-list/inactive-member",
          icon: <X className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Income Reports",
      href: "/dashboard/owner/income-reports",
      icon: <TrendingUp className="w-5 h-5" />,
      children: [
        {
          label: "unmatched",
          href: "/dashboard/owner/income-reports/matching-income",
          icon: <GitBranch className="w-4 h-4" />,
        },
        {
          label: "Sponsor Matching Income",
          href: "/dashboard/owner/income-reports/sponsor-matching-income",
          icon: <Users className="w-4 h-4" />,
        },
        {
          label: "ROYALTY-1 Income",
          href: "/dashboard/owner/income-reports/royalty-1-income",
          icon: <Crown className="w-4 h-4" />,
        },
        {
          label: "FAST-START-ROYALTY Income",
          href: "/dashboard/owner/income-reports/fast-start-royalty-income",
          icon: <Award className="w-4 h-4" />,
        },
        {
          label: "PRESIDENT ROYALTY Income",
          href: "/dashboard/owner/income-reports/president-royalty-income",
          icon: <Gem className="w-4 h-4" />,
        },
        {
          label: "Rank and Reward Income",
          href: "/dashboard/owner/income-reports/rank-reward-income",
          icon: <Award className="w-4 h-4" />,
        },
        {
          label: "Nomine Income",
          href: "/dashboard/owner/income-reports/nomine-income",
          icon: <IndianRupee className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Reports List",
      href: "/dashboard/owner/reports-list",
      icon: <FileText className="w-5 h-5" />,
      children: [
        {
          label: "Rank Report",
          href: "/dashboard/owner/reports-list/rank-report",
          icon: <Award className="w-4 h-4" />,
        },
        {
          label: "Royalty Report",
          href: "/dashboard/owner/reports-list/royalty-report",
          icon: <Gem className="w-4 h-4" />,
        },
        {
          label: "Matching Report",
          href: "/dashboard/owner/reports-list/matching-report",
          icon: <BarChart3 className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Member Network",
      href: "/dashboard/owner/member-network",
      icon: <Network className="w-5 h-5" />,
      children: [
        {
          label: "Sponsor Team",
          href: "/dashboard/owner/member-network/sponsor-team",
          icon: <Users className="w-4 h-4" />,
        },
        {
          label: "Level Team",
          href: "/dashboard/owner/member-network/level-team",
          icon: <GitBranch className="w-4 h-4" />,
        },
        {
          label: "Binary Tree",
          href: "/dashboard/owner/member-network/binary-tree",
          icon: <Workflow className="w-4 h-4" />,
        },
      ],
    },

    {
      label: "Support",
      href: "/dashboard/owner/support",
      icon: <Headphones className="w-5 h-5" />,
      children: [
        {
          label: "Support Ticket",
          href: "/dashboard/owner/support/support-ticket",
          icon: <Headphones className="w-4 h-4" />,
        },
      ],
    },
  ];

  const navItems = useMemo(() => {
    return role === "client" ? clientNav : ownerNav;
  }, [role]);

  const [openMenus, setOpenMenus] = useState<string[]>([]);

  useEffect(() => {
    const activeMenus = navItems
      .filter((item) =>
        item.children?.some((child) => pathname.startsWith(child.href)),
      )
      .map((item) => item.label);

    setOpenMenus((prev) => [...new Set([...prev, ...activeMenus])]);
  }, [pathname]);

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  };

  const isActive = (href: string) => {
    return pathname === href;
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-[70] md:hidden w-11 h-11 rounded-2xl bg-white border border-gray-200 shadow-lg flex items-center justify-center"
      >
        <Menu className="w-5 h-5" />
      </button>
      <div
        onClick={() => setIsOpen(false)}
        className={cn(
          "fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300",
          isOpen ? "opacity-100 visible" : "opacity-0 invisible",
        )}
      />

      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-screen w-[290px] bg-[#f7f7fb] border-r border-gray-200 transition-transform duration-300 ease-out flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
      >
        <div className="sticky top-0 z-20 bg-[#f7f7fb] border-b border-gray-200 px-6 py-5 flex items-center justify-between">
          <Link href="/dashboard/client" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="logo"
              className="w-12 h-12 object-contain"
            />

            <h2 className="text-[24px] font-black tracking-tight">
              <span className="text-black">Life</span>
              <span className="text-orange-500">Aim</span>
            </h2>
          </Link>

          <button onClick={() => setIsOpen(false)} className="md:hidden">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar px-4 py-5">
          <nav className="space-y-1.5 pb-6">
            {navItems.map((item) => {
              const hasChildren = item.children && item.children.length > 0;

              const isMenuOpen = openMenus.includes(item.label);

              return (
                <div key={item.label} className="space-y-1">
                  {hasChildren ? (
                    <button
                      onClick={() => toggleMenu(item.label)}
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-200",
                        isMenuOpen
                          ? "bg-orange-50 text-orange-500"
                          : "hover:bg-white text-gray-700",
                      )}
                    >
                      <div className="flex items-center gap-4">
                        {item.icon}

                        <span className="font-semibold text-[15px]">
                          {item.label}
                        </span>
                      </div>

                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-300",
                          isMenuOpen && "rotate-180",
                        )}
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => {
                        if (window.innerWidth < 768) {
                          setIsOpen(false);
                        }
                      }}
                      className={cn(
                        "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200",
                        isActive(item.href)
                          ? "bg-orange-50 text-orange-500"
                          : "hover:bg-white text-gray-700",
                      )}
                    >
                      {item.icon}

                      <span className="font-semibold text-[15px]">
                        {item.label}
                      </span>
                    </Link>
                  )}

                  {hasChildren && (
                    <div
                      className={cn(
                        "grid transition-all duration-300 ease-in-out",
                        isMenuOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="ml-5 mt-1 border-l border-gray-200 pl-4 space-y-1">
                          {item.children?.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              scroll={false}
                              onClick={() => {
                                if (window.innerWidth < 768) {
                                  setIsOpen(false);
                                }
                              }}
                              className={cn(
                                "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200",
                                isActive(child.href)
                                  ? "bg-orange-50 text-orange-500"
                                  : "text-gray-600 hover:bg-white hover:text-black",
                              )}
                            >
                              {child.icon}

                              <span className="text-sm font-medium">
                                {child.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-gray-200 p-4 bg-[#f7f7fb]">
          <button
            onClick={handleLogout}
            className="w-40 h-11 ml-10 rounded-2xl border border-transparent hover:border-black  transition-all duration-300 text-black   font-semibold flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>
      <div className="hidden md:block w-[290px] shrink-0" />
    </>
  );
}
