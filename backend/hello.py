import pyshark
import pandas as pd
from collections import defaultdict
import os

# -----------------------------
# CONFIG
# -----------------------------
pcap_file = r"C:\Users\Lenovo\Desktop\IDS1\test1.pcapng"   # <-- change to your Wireshark .pcap path
output_csv = "flows_features_bidirectional9.csv"

# -----------------------------
# 1. Initialize flow dictionary
# -----------------------------
flows = defaultdict(lambda: {
    'L4_SRC_PORT': 0,
    'L4_DST_PORT': 0,
    'PROTOCOL': 0,
    'L7_PROTO': '',
    'IN_BYTES': 0,
    'OUT_BYTES': 0,
    'IN_PKTS': 0,
    'OUT_PKTS': 0,
    'TCP_FLAGS': '',
    'FLOW_DURATION_MILLISECONDS': 0.0,
    'START_TIME': None,
    'END_TIME': None
})

# -----------------------------
# 2. Process packets
# -----------------------------
print("⏳ Processing packets... This may take a while for large pcap files.")
cap = pyshark.FileCapture(pcap_file, keep_packets=False)

for pkt in cap:
    try:
        # IP info
        if hasattr(pkt, 'ip'):
            src = pkt.ip.src
            dst = pkt.ip.dst
        else:
            continue  # skip non-IP packets

        # Protocol and ports
        proto = pkt.transport_layer
        if proto == 'TCP':
            src_port = int(pkt.tcp.srcport)
            dst_port = int(pkt.tcp.dstport)
        elif proto == 'UDP':
            src_port = int(pkt.udp.srcport)
            dst_port = int(pkt.udp.dstport)
        else:
            continue

        # Flow key (bidirectional)
        flow_key = tuple(sorted([(src, src_port), (dst, dst_port)]))

        # Initialize protocol number
        proto_num = 6 if proto == 'TCP' else 17
        flows[flow_key]['PROTOCOL'] = proto_num
        flows[flow_key]['L4_SRC_PORT'] = src_port
        flows[flow_key]['L4_DST_PORT'] = dst_port
        flows[flow_key]['L7_PROTO'] = proto

        # Time
        ts = float(pkt.sniff_timestamp)
        if flows[flow_key]['START_TIME'] is None:
            flows[flow_key]['START_TIME'] = ts
        flows[flow_key]['END_TIME'] = ts

        # Bytes and packets
        length = int(pkt.length)
        if (src, src_port) < (dst, dst_port):
            flows[flow_key]['IN_BYTES'] += length
            flows[flow_key]['IN_PKTS'] += 1
        else:
            flows[flow_key]['OUT_BYTES'] += length
            flows[flow_key]['OUT_PKTS'] += 1

        # TCP Flags (if TCP)
        if proto == 'TCP' and hasattr(pkt, 'tcp'):
            flag_str = pkt.tcp.flags
            flows[flow_key]['TCP_FLAGS'] = str(flag_str)

    except Exception as e:
        continue

cap.close()
print("✅ Packet processing completed!")

# -----------------------------
# 3. Convert to DataFrame
# -----------------------------
flow_records = []
for key, val in flows.items():
    val['FLOW_DURATION_MILLISECONDS'] = (val['END_TIME'] - val['START_TIME']) * 1000 if val['END_TIME'] else 0
    del val['START_TIME'], val['END_TIME']
    flow_records.append(val)

df = pd.DataFrame(flow_records)

# -----------------------------
# 4. Encode categorical values
# -----------------------------
# Map L7_PROTO → numeric
df['L7_PROTO'] = df['L7_PROTO'].map({'TCP':6, 'UDP':17, 'OTHER':0}).fillna(0)

# TCP flags to integer
def tcp_flags_to_int(flag_str):
    if pd.isna(flag_str):
        return 0
    mapping = {'F':1, 'S':2, 'R':4, 'P':8, 'A':16, 'U':32}
    total = 0
    for ch in str(flag_str):
        total += mapping.get(ch, 0)
    return total

df['TCP_FLAGS'] = df['TCP_FLAGS'].apply(tcp_flags_to_int)

# -----------------------------
# 5. Save CSV
# -----------------------------
df.to_csv(output_csv, index=False)
print(f"📁 Flow feature CSV saved as: {output_csv}")
print(df.head())
