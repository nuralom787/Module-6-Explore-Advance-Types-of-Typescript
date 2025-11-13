// as const assertion.

// enum userRole {
//     Admin = "Admin",
//     Editor = "Editor",
//     Viewer = "Viewer"
// };

const userRole = {
    Admin: "Admin",
    Editor: "Editor",
    Viewer: "Viewer"
} as const;


// userRole.Admin = "user"

// const canEdit = (role: userRole) => {
//     if (role === userRole.Admin || role === userRole.Editor) {
//         return true
//     } else {
//         return false
//     }
// };


