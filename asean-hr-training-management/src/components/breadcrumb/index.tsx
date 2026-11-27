"use client";
// import { Icon } from "@components/common/icons";
import { Breadcrumb } from "antd";
import { BreadcrumbProps } from "antd/lib";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Home from "@public/assets/icon/home.svg";

const DynamicBreadcrumb: React.FC<BreadcrumbProps> = (props: BreadcrumbProps) => {
  const pathname = usePathname();

  // Split the pathname into an array of parts
  const pathParts = pathname.split("/").filter((part) => part);

  // Create breadcrumb items
  const breadcrumbItems = pathParts.map((part, index) => {
    // Construct the URL for each breadcrumb item
    const href = "/" + pathParts.slice(0, index + 1).join("/");

    // Capitalize the breadcrumb label (you can customize this)

    const label =
      index === 0 ? (
        <div className='flex items-center gap-3'>
          {/* <Icon alt='' height={18} width={18} src='/assets/icon/home.svg' color='#ffffff' /> */}
          <Home height={18} width={18} />
          <p className='text-black-75'>Dashboard</p>
        </div>
      ) : (
        part.charAt(0).toUpperCase() + part.slice(1)
      );

    // If it's the last item, don't wrap it in a Link
    // const isLastItem = index === pathParts.length - 1;

    // if (isLastItem) return <Breadcrumb.Item key={href}>{label}</Breadcrumb.Item>;

    // return (
    //   <Breadcrumb.Item key={href}>
    //     <Link href={href}>{label}</Link>
    //   </Breadcrumb.Item>
    // );

    return {
      title: index === pathParts.length - 1 ? label : <Link href={href}>{label}</Link>,
      key: href,
    };
  });

  // return <Breadcrumb {...props}>{breadcrumbItems}</Breadcrumb>;
  // if (breadcrumbItems.length > 0) {
  //   const lastItem = breadcrumbItems.pop();
  //   if (lastItem) {
  //     breadcrumbItems.push({ title: lastItem.title, key: lastItem.key, isLastItem: true });
  //   }
  // }

  return <Breadcrumb items={breadcrumbItems} {...props} />;
};

export default DynamicBreadcrumb;
