export interface FortiInterface {
  name: string;
  status: 'up' | 'down';
  ip: string;
  mask: string;
  type: string;
  speed: string;
}

export const MOCK_INTERFACES: FortiInterface[] = [
  { name: 'wan1', status: 'up', ip: '190.12.45.18', mask: '255.255.255.252', type: 'physical', speed: '1000Mbps' },
  { name: 'wan2', status: 'down', ip: '0.0.0.0', mask: '0.0.0.0', type: 'physical', speed: '1000Mbps' },
  { name: 'lan1', status: 'up', ip: '192.168.1.1', mask: '255.255.255.0', type: 'physical', speed: '1000Mbps' },
  { name: 'lan2', status: 'up', ip: '192.168.2.1', mask: '255.255.255.0', type: 'physical', speed: '1000Mbps' },
  { name: 'lan3', status: 'down', ip: '192.168.3.1', mask: '255.255.255.0', type: 'physical', speed: '1000Mbps' },
  { name: 'lan4', status: 'down', ip: '192.168.4.1', mask: '255.255.255.0', type: 'physical', speed: '1000Mbps' },
  { name: 'dmz', status: 'down', ip: '10.0.0.1', mask: '255.255.255.0', type: 'physical', speed: '1000Mbps' },
];

export const MOCK_SHOW_RUN = `config system global
    set hostname "FortiGate-50E-Office"
    set timezone 04
end
config system interface
    edit "wan1"
        set vdom "root"
        set ip 190.12.45.18 255.255.255.252
        set allowaccess ping https ssh
        set type physical
        set snmp-index 1
    next
    edit "wan2"
        set vdom "root"
        set mode dhcp
        set type physical
        set snmp-index 2
    next
    edit "lan1"
        set vdom "root"
        set ip 192.168.1.1 255.255.255.0
        set allowaccess ping https ssh http
        set type physical
        set snmp-index 3
    next
end
config firewall policy
    edit 1
        set name "Internet Access"
        set srcintf "lan1"
        set dstintf "wan1"
        set action accept
        set srcaddr "all"
        set dstaddr "all"
        set schedule "always"
        set service "ALL"
        set utm-status enable
        set ssl-ssh-profile "certificate-inspection"
        set av-profile "default"
        set webfilter-profile "default"
        set ips-sensor "default"
        set application-list "default"
        set logtraffic all
        set nat enable
    next
end
config router static
    edit 1
        set gateway 190.12.45.17
        set device "wan1"
    next
end`;