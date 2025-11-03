from scapy.all import rdpcap, IP, TCP, UDP
from collections import defaultdict
import pandas as pd

# Load pcap
packets = rdpcap(r"C:\Users\Lenovo\Desktop\IDS1\test1.pcapng")

# Flows dictionary keyed by 5-tuple
flows = defaultdict(lambda: {
    "src_ip": "",
    "dst_ip": "",
    "l4_src_port": 0,
    "l4_dst_port": 0,
    "proto": 0,
    "l7_proto": "",
    "in_bytes": 0,
    "out_bytes": 0,
    "in_pkts": 0,
    "out_pkts": 0,
    "tcp_flags": set(),
    "timestamps": []
})

def get_l7_proto(pkt):
    if TCP in pkt:
        return "TCP"
    elif UDP in pkt:
        return "UDP"
    else:
        return "OTHER"

for pkt in packets:
    if IP in pkt:
        src_ip = pkt[IP].src
        dst_ip = pkt[IP].dst
        proto = pkt.proto
        l4_src_port = pkt.sport if hasattr(pkt,'sport') else 0
        l4_dst_port = pkt.dport if hasattr(pkt,'dport') else 0
        l7_proto = get_l7_proto(pkt)
        length = len(pkt)
        timestamp = pkt.time

        # Use sorted tuple to handle bidirectional flows
        key = tuple(sorted([(src_ip, l4_src_port), (dst_ip, l4_dst_port)])) + (proto,)

        # Store metadata
        if flows[key]["src_ip"] == "":
            flows[key]["src_ip"] = src_ip
            flows[key]["dst_ip"] = dst_ip
            flows[key]["l4_src_port"] = l4_src_port
            flows[key]["l4_dst_port"] = l4_dst_port
            flows[key]["proto"] = proto
            flows[key]["l7_proto"] = l7_proto

        flows[key]["timestamps"].append(timestamp)
        flows[key]["tcp_flags"].add(pkt[TCP].flags if TCP in pkt else 0)

        # Determine direction
        if src_ip == flows[key]["src_ip"]:
            flows[key]["out_bytes"] += length
            flows[key]["out_pkts"] += 1
        else:
            flows[key]["in_bytes"] += length
            flows[key]["in_pkts"] += 1

# Convert to DataFrame
data = []
for f in flows.values():
    duration = max(f["timestamps"]) - min(f["timestamps"]) if f["timestamps"] else 0
    tcp_flags = '+'.join([str(t) for t in f["tcp_flags"]])
    data.append([
        f["l4_src_port"],
        f["l4_dst_port"],
        f["proto"],
        f["l7_proto"],
        f["in_bytes"],
        f["out_bytes"],
        f["in_pkts"],
        f["out_pkts"],
        tcp_flags,
        duration * 1000  # milliseconds
    ])

df = pd.DataFrame(data, columns=[
    "L4_SRC_PORT", "L4_DST_PORT", "PROTOCOL", "L7_PROTO",
    "IN_BYTES", "OUT_BYTES", "IN_PKTS", "OUT_PKTS",
    "TCP_FLAGS", "FLOW_DURATION_MILLISECONDS"
])

# Save CSV
df.to_csv("flows_features_bidirectional.csv", index=False)
print(df.head())
