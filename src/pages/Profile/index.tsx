import React, { useEffect } from 'react';
import { List } from 'antd-mobile';
import { useTranslation } from 'react-i18next';

const Profile: React.FC = () => {
  const { t } = useTranslation('common');

  useEffect(() => {
    document.title = 'Profile';
  }, []);

  return (
    <div>
      <List header='User Settings'>
        <List.Item extra='v1.0.0'>App Version</List.Item>
        <List.Item clickable>Language: {t('hello')}</List.Item>
      </List>
    </div>
  );
};

export default Profile;
