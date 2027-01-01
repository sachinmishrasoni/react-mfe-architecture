import { lazy, Suspense } from "react";
import { Route } from "react-router-dom";

const HRApp = lazy(() => import("hr/App"));
const StudentApp = lazy(() => import("student/App"));
const FinanceApp = lazy(() => import("finance/App"));
const InventoryApp = lazy(() => import("inventory/App"));

const RemoteFallback = () => <div>Loading module...</div>;

export const RemoteRoutes = () => (
    <>
        <Route
            path="/hr/*"
            element={
                <Suspense fallback={<RemoteFallback />}>
                    <HRApp />
                </Suspense>
            }
        />

        <Route
            path="/student/*"
            element={
                <Suspense fallback={<RemoteFallback />}>
                    <StudentApp />
                </Suspense>
            }
        />

        <Route
            path="/finance/*"
            element={
                <Suspense fallback={<RemoteFallback />}>
                    <FinanceApp />
                </Suspense>
            }
        />

        <Route
            path="/inventory/*"
            element={
                <Suspense fallback={<RemoteFallback />}>
                    <InventoryApp />
                </Suspense>
            }
        />
    </>
);