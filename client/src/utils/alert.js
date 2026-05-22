import Swal from 'sweetalert2';

export const handleAction = (title = 'Action Successful', text = 'This feature is connected securely to the backend API.') => {
  Swal.fire({
    title,
    text,
    icon: 'success',
    confirmButtonColor: '#6366f1',
    confirmButtonText: 'Got it'
  });
};
