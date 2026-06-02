/* ==========================
   LOAD PROFILE
========================== */

async function loadProfile(){

    try{

        const response =
            await fetch(
                `api/profile/`,
                {
                    credentials:'include'
                }
            );

        console.log('Profile response status:', response.status);

        if(response.status === 401){
            window.location.href = 'signin.html';
            return;
        }

        const data =
            await response.json();

        console.log('Profile data:', data);

        if(data.success && data.user){

            document
            .getElementById(
                'profileName'
            )
            .textContent =
            data.user.username || 'N/A';

            document
            .getElementById(
                'profileEmail'
            )
            .textContent =
            data.user.email || 'N/A';

        }
        else{

            console.error('Failed to load profile:', data.message);
            
            document
            .getElementById(
                'profileName'
            )
            .textContent =
            'Failed to load';

            document
            .getElementById(
                'profileEmail'
            )
            .textContent =
            'Failed to load';

        }

    }
    catch(err){

        console.error('Profile loading error:', err);

        document
        .getElementById(
            'profileName'
        )
        .textContent =
        'Error loading profile';

        document
        .getElementById(
            'profileEmail'
        )
        .textContent =
        'Error loading profile';

    }

}

/* ==========================
   INITIAL LOAD
========================== */

loadProfile();
