
#!/bin/bash
USER=$1

pkill -u $USER 2>/dev/null
userdel -r $USER 2>/dev/null
rm -rf /tmp/*
rm -rf /var/tmp/*
rm -rf /home/$USER/.config/google-chrome
rm -rf /home/$USER/.mozilla

if id "$USER" &>/dev/null; then
  echo "FAILED"
else
  echo "SUCCESS_WIPED"
fi
