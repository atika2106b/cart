import { Breadcrumbs } from '@/components/breadcrumbs';
import { Icon } from '@/components/icon';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { UserMenuContent } from '@/components/user-menu-content';
import { useInitials } from '@/hooks/use-initials';
import { cn, isSameUrl, resolveUrl } from '@/lib/utils';
import { type BreadcrumbItem, type NavItem, type SharedData } from '@/types';
import { Inertia } from '@inertiajs/inertia';
import { Form, Link, usePage } from '@inertiajs/react';
import { LayoutGrid, Menu, Search, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import AppLogo from './app-logo';
import AppLogoIcon from './app-logo-icon';

const mainNavItems: NavItem[] = [
    {
        title: 'Products',
        href: '/products',
        icon: LayoutGrid,
    },
];

const rightNavItems: NavItem[] = [
    {
        title: 'Cart',
        href: '/cart',
        icon: ShoppingCart,
    },
];

const activeItemStyles =
    'text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100';

interface AppHeaderProps {
    breadcrumbs?: BreadcrumbItem[];
}

export function AppHeader({ breadcrumbs = [] }: AppHeaderProps) {
    const page = usePage<SharedData>();
    const { auth } = page.props;
    const getInitials = useInitials();

    const [cart, setCart] = useState<any | null>(null);

    useEffect(() => {
        if (!auth?.user) {
            setCart(null);
            return;
        }

        const fetchCart = () => {
            fetch('/cart', { headers: { Accept: 'application/json' } })
                .then((r) => (r.ok ? r.json() : Promise.resolve(null)))
                .then((data) => setCart(data))
                .catch(() => setCart(null));
        };

        // initial fetch
        fetchCart();

        // re-fetch after any Inertia visit (form submissions, navigation)
        const unsubscribe = Inertia.on('finish', fetchCart);

        return () => {
            unsubscribe();
        };
    }, [auth]);
    return (
        <>
            <div className="border-b border-sidebar-border/80 bg-neutral-900 text-neutral-100">
                <div className="mx-auto flex h-16 items-center px-4 md:max-w-7xl">
                    {/* Mobile Menu */}
                    <div className="lg:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="mr-2 h-[34px] w-[34px]"
                                >
                                    <Menu className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent
                                side="left"
                                className="flex h-full w-64 flex-col items-stretch justify-between border-r border-neutral-800 bg-neutral-900 text-neutral-100"
                            >
                                <SheetTitle className="sr-only">
                                    Navigation Menu
                                </SheetTitle>
                                <SheetHeader className="flex justify-start text-left">
                                    <AppLogoIcon className="h-6 w-6 fill-current text-black dark:text-white" />
                                </SheetHeader>
                                <div className="flex h-full flex-1 flex-col space-y-4 p-4">
                                    <div className="flex h-full flex-col justify-between text-sm">
                                        <div className="flex flex-col space-y-4">
                                            {mainNavItems.map((item) => (
                                                <Link
                                                    key={item.title}
                                                    href={item.href}
                                                    className="flex items-center space-x-2 font-medium text-neutral-100"
                                                >
                                                    {item.icon && (
                                                        <Icon
                                                            iconNode={item.icon}
                                                            className="h-5 w-5"
                                                        />
                                                    )}
                                                    <span>{item.title}</span>
                                                </Link>
                                            ))}
                                        </div>

                                        <div className="flex flex-col space-y-4">
                                            {rightNavItems.map((item) => (
                                                <a
                                                    key={item.title}
                                                    href={resolveUrl(item.href)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center space-x-2 font-medium text-neutral-100"
                                                >
                                                    {item.icon && (
                                                        <Icon
                                                            iconNode={item.icon}
                                                            className="h-5 w-5"
                                                        />
                                                    )}
                                                    <span>{item.title}</span>
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>

                    <Link
                        href={'/'}
                        prefetch
                        className="flex items-center space-x-2"
                    >
                        <AppLogo />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="ml-6 hidden h-full items-center space-x-6 lg:flex">
                        <NavigationMenu className="flex h-full items-stretch">
                            <NavigationMenuList className="flex h-full items-stretch space-x-2">
                                {mainNavItems.map((item, index) => (
                                    <NavigationMenuItem
                                        key={index}
                                        className="relative flex h-full items-center"
                                    >
                                        <Link
                                            href={item.href}
                                            className={cn(
                                                navigationMenuTriggerStyle(),
                                                isSameUrl(
                                                    page.url,
                                                    item.href,
                                                ) && activeItemStyles,
                                                'h-9 cursor-pointer px-3',
                                            )}
                                        >
                                            {item.icon && (
                                                <Icon
                                                    iconNode={item.icon}
                                                    className="mr-2 h-4 w-4"
                                                />
                                            )}
                                            {item.title}
                                        </Link>
                                        {isSameUrl(page.url, item.href) && (
                                            <div className="absolute bottom-0 left-0 h-0.5 w-full translate-y-px bg-black dark:bg-white"></div>
                                        )}
                                    </NavigationMenuItem>
                                ))}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    <div className="ml-auto flex items-center space-x-2">
                        <div className="relative flex items-center space-x-1">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="group h-9 w-9 cursor-pointer"
                            >
                                <Search className="!size-5 opacity-80 group-hover:opacity-100" />
                            </Button>
                            <div className="lg:flex">
                                {rightNavItems.map((item) => {
                                    if (
                                        item.href === '/cart' ||
                                        item.title === 'Cart'
                                    ) {
                                        return null;
                                    }

                                    return (
                                        <TooltipProvider
                                            key={item.title}
                                            delayDuration={0}
                                        >
                                            <Tooltip>
                                                <TooltipTrigger>
                                                    <a
                                                        href={resolveUrl(
                                                            item.href,
                                                        )}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="group ml-1 inline-flex h-9 w-9 items-center justify-center rounded-md bg-transparent p-0 text-sm font-medium text-accent-foreground ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                                                    >
                                                        <span className="sr-only">
                                                            {item.title}
                                                        </span>
                                                        {item.icon && (
                                                            <Icon
                                                                iconNode={
                                                                    item.icon
                                                                }
                                                                className="size-5 opacity-80 group-hover:opacity-100"
                                                            />
                                                        )}
                                                    </a>
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    <p>{item.title}</p>
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    );
                                })}

                                {/* Cart sheet trigger (desktop) */}
                                <Sheet>
                                    <SheetTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="ml-2 h-9 w-9"
                                        >
                                            <ShoppingCart className="!size-5" />
                                        </Button>
                                    </SheetTrigger>
                                    <SheetContent
                                        side="right"
                                        className="w-96 border-l border-neutral-800 bg-neutral-900 text-neutral-100"
                                    >
                                        <SheetHeader>
                                            <SheetTitle>Your cart</SheetTitle>
                                        </SheetHeader>

                                        <div className="mt-4 space-y-4">
                                            {!cart ||
                                            !cart.items ||
                                            cart.items.length === 0 ? (
                                                <div className="text-sm text-neutral-400">
                                                    Your cart is empty.
                                                </div>
                                            ) : (
                                                cart.items.map((it: any) => (
                                                    <div
                                                        key={it.id}
                                                        className="flex items-start justify-between gap-3 border-b border-neutral-800 pb-3"
                                                    >
                                                        <div className="flex-1">
                                                            <div className="font-medium text-neutral-100">
                                                                {
                                                                    it.product
                                                                        .name
                                                                }
                                                            </div>
                                                            <div className="text-sm text-neutral-300">
                                                                $
                                                                {parseFloat(
                                                                    it.product
                                                                        .price,
                                                                ).toFixed(2)}
                                                            </div>
                                                            <div className="flex items-center gap-3">
                                                                <div className="text-xs text-neutral-400">
                                                                    {
                                                                        it
                                                                            .product
                                                                            .category
                                                                            ?.name
                                                                    }
                                                                </div>
                                                                <span
                                                                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${it.product.stock_quantity > 0 ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}
                                                                >
                                                                    {it.product
                                                                        .stock_quantity >
                                                                    0
                                                                        ? 'In stock'
                                                                        : 'Out of stock'}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-col items-end gap-2">
                                                            <Form
                                                                method="patch"
                                                                action={`/cart/items/${it.id}`}
                                                                className="flex items-center gap-2"
                                                            >
                                                                <input
                                                                    type="number"
                                                                    name="quantity"
                                                                    defaultValue={
                                                                        it.quantity
                                                                    }
                                                                    min={1}
                                                                    max={
                                                                        it
                                                                            .product
                                                                            .stock_quantity
                                                                    }
                                                                    className="w-16 rounded border border-neutral-700 bg-neutral-800 p-1 text-neutral-100"
                                                                />
                                                                <Button
                                                                    type="submit"
                                                                    size="sm"
                                                                >
                                                                    Update
                                                                </Button>
                                                            </Form>

                                                            <Form
                                                                method="post"
                                                                action={`/cart/items/${it.id}`}
                                                                onSubmit={(e) =>
                                                                    e.currentTarget.setAttribute(
                                                                        'data-method',
                                                                        'delete',
                                                                    )
                                                                }
                                                            >
                                                                <input
                                                                    type="hidden"
                                                                    name="_method"
                                                                    value="delete"
                                                                />
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                >
                                                                    Remove
                                                                </Button>
                                                            </Form>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>

                                        <div className="mt-6">
                                            <Link href="/cart">
                                                <Button className="bg-accent text-white hover:brightness-110">
                                                    Open full cart
                                                </Button>
                                            </Link>
                                        </div>
                                    </SheetContent>
                                </Sheet>
                            </div>
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    className="size-10 rounded-full p-1"
                                >
                                    <Avatar className="size-8 overflow-hidden rounded-full">
                                        <AvatarImage
                                            src={auth.user.avatar}
                                            alt={
                                                auth.user.full_name ??
                                                `${auth.user.first_name} ${auth.user.last_name}`
                                            }
                                        />
                                        <AvatarFallback className="rounded-lg bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                                            {getInitials(auth.user)}
                                        </AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end">
                                <UserMenuContent user={auth.user} />
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </div>
            {breadcrumbs.length > 1 && (
                <div className="flex w-full border-b border-sidebar-border/70">
                    <div className="mx-auto flex h-12 w-full items-center justify-start px-4 text-neutral-500 md:max-w-7xl">
                        <Breadcrumbs breadcrumbs={breadcrumbs} />
                    </div>
                </div>
            )}
        </>
    );
}
