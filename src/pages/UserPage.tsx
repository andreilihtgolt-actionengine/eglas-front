import { RoleLayout } from '../components/RoleLayout';
import { ProductsViewer } from '../components/ProductsViewer';

export function UserPage() {
  return (
    <RoleLayout title="User">
      <ProductsViewer />
    </RoleLayout>
  );
}
